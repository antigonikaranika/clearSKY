const fs = require("fs");
const xlsx = require("xlsx");
const pool = require("../db");

require("dotenv").config();

const CustomError = require("../customErrors");
const asyncHandler = require("express-async-handler");
const { publishGradeSyncMessage } = require("../rabbitmq/publisher");

const uploadGrades = asyncHandler(async (req, res) => {
  const xlsxFile = req.file;
  const { institution_id: institutionID, status } = req.body;

  // Check if file is provided
  if (!xlsxFile) {
    throw new CustomError.BadRequest("The Excel file is missing.");
  }

  // Validate file type
  if (
    xlsxFile.mimetype !==
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" &&
    xlsxFile.mimetype !== "application/vnd.ms-excel"
  ) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest("The file is not a valid Excel file.");
  }

  const grades = [];
  let weights = [];

  const workbook = xlsx.readFile(xlsxFile.path);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  const gradesData = xlsx.utils.sheet_to_json(worksheet, {
    defval: "",
    range: 2,
  });

  if (gradesData.length === 0) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest("No data found in the Excel file.");
  }

  const requiredColumns = [
    "Αριθμός Μητρώου",
    "Ονοματεπώνυμο",
    "Ακαδημαϊκό E-mail",
    "Περίοδος δήλωσης",
    "Τμήμα Τάξης",
    "Κλίμακα βαθμολόγησης",
    "Βαθμολογία",
  ];

  // Validate column structure in the first row
  const firstRow = gradesData[0];
  const missingColumns = requiredColumns.filter((col) => !(col in firstRow));

  if (missingColumns.length > 0) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      `The Excel file is missing the following required columns: ${missingColumns.join(
        ", "
      )}.`
    );
  }

  let weightsData = xlsx.utils.sheet_to_json(worksheet, { defval: "" });
  weightsData = weightsData[0];

  // Extract valid weight entries (W01, W02, etc.)
  const weightEntries = Object.entries(weightsData).filter(([key, value]) =>
    /^W\d+$/i.test(key)
  );

  // Ensure at least one weight is defined
  if (weightEntries.length === 0) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      "No valid weight columns (e.g., W01, W02, ...) were found in the Excel file."
    );
  }

  // Validate that all weights are numeric
  const invalidWeights = weightEntries.filter(
    ([_, value]) => typeof value !== "number" || isNaN(value)
  );

  if (invalidWeights.length > 0) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      `Some weight values are not numeric: ${invalidWeights
        .map(([key]) => key)
        .join(", ")}.`
    );
  }

  // Convert and sort weights by question number (W01 < W02 < ...)
  weights = weightEntries
    .sort(([a], [b]) => parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10))
    .map(([_, value]) => value);

  // Check if weights sum to exactly 100
  const totalWeight = weights.reduce((sum, val) => sum + val, 0);
  if (totalWeight !== 100) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      `The total sum of weights must be 100. Currently: ${totalWeight}`
    );
  }

  // Validate number of Qxx keys matches number of weights
  const questionKeys = Object.keys(firstRow).filter((key) =>
    /^Q\d+$/i.test(key)
  );

  if (questionKeys.length !== weights.length) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      `Mismatch between number of questions (${questionKeys.length}) and number of weights (${weights.length}). They must be equal.`
    );
  }

  // Extract weights into an array
  weights = Object.entries(weightsData)
    .filter(([key, value]) => /^W\d+$/i.test(key) && typeof value === "number")
    .map(([key, value]) => value);

  grades.push(...gradesData);
  fs.unlinkSync(xlsxFile.path);

  if (status == "temp") {
    // Insert each student's grade into the DB
    for (const grade of grades) {
      const {
        "Αριθμός Μητρώου": regID,
        Ονοματεπώνυμο: fullName,
        "Ακαδημαϊκό E-mail": email,
        "Περίοδος δήλωσης": exam_period,
        "Τμήμα Τάξης": raw_class_id,
        Βαθμολογία: tempGrade,
      } = grade;

      const class_id_match = raw_class_id.match(/\((\d+)\)/);
      const classID = class_id_match ? parseInt(class_id_match[1], 10) : null;

      // Look up user_id from users table
      const [userResult] = await pool.query(
        `SELECT id FROM users WHERE email = ? AND reg_id = ? AND full_name = ? AND institution_id = ? `,
        [email, regID, fullName, institutionID]
      );

      if (userResult.length === 0) {
        throw new CustomError.BadRequest(
          `Student not found: ${regID}, ${fullName}`
        );
      }

      const userID = userResult[0].id;

      const insertGradeResult = await pool.query(
        `INSERT INTO grades
        (user_id, class_id, class_institution_id, exam_period, grade, date_added)
        VALUES (?, ?, ?, ?, ?, CURRENT_DATE())`,
        [userID, classID, institutionID, exam_period, tempGrade]
      );

      const grade_id = insertGradeResult[0].insertId;

      const questions = [];

      for (const [key, value] of Object.entries(grade)) {
        if (/^Q\d+$/i.test(key)) {
          // Extract question number as integer, e.g. Q01 -> 1
          const questionNumber = parseInt(key.slice(1), 10);
          const weight = weights[questionNumber - 1];

          // Insert into questions table
          await pool.query(
            `INSERT INTO questions (grade_id, question_id, grade, weight)
              VALUES (?, ?, ?, ?)`,
            [grade_id, questionNumber, value, weight]
          );
          questions.push({
            question_id: questionNumber,
            grade: value,
            weight,
          });
        }
      }
      // Publish to RabbitMQ for syncing
      publishGradeSyncMessage("grades_inserted", {
        grade: {
          id: grade_id,
          user_id: userID,
          class_id: classID,
          class_institution_id: institutionID,
          exam_period: exam_period,
          grade: tempGrade,
          date_added: new Date().toISOString().split("T")[0],
          questions,
        },
      });
    }

    res
      .status(200)
      .json({ status: "success", message: "Grades uploaded succesfully!" });
  } else if (status == "final") {
    for (const grade of grades) {
      const {
        "Αριθμός Μητρώου": regID,
        Ονοματεπώνυμο: fullName,
        "Ακαδημαϊκό E-mail": email,
        "Περίοδος δήλωσης": exam_period,
        "Τμήμα Τάξης": raw_class_id,
        Βαθμολογία: finalGrade,
      } = grade;

      const class_id_match = raw_class_id.match(/\((\d+)\)/);
      const classID = class_id_match ? parseInt(class_id_match[1], 10) : null;

      // Look up user_id from users table
      const [userResult] = await pool.query(
        `SELECT id FROM users WHERE email = ? AND reg_id = ? AND full_name = ? AND institution_id = ? `,
        [email, regID, fullName, institutionID]
      );

      if (userResult.length === 0) {
        throw new CustomError.BadRequest(
          `Student not found for: ${regID}, ${fullName}`
        );
      }

      const userID = userResult[0].id;

      // Update grade
      await pool.query(
        `UPDATE grades 
       SET status = true, grade = ?, date_finalized = CURRENT_DATE()
       WHERE user_id = ? AND class_id = ? AND class_institution_id = ? AND exam_period = ?`,
        [finalGrade, userID, classID, institutionID, exam_period]
      );

      // Find the grade_id to update questions
      const [gradeRecord] = await pool.query(
        `SELECT id FROM grades 
       WHERE user_id = ? AND class_id = ? AND class_institution_id = ? AND exam_period = ?`,
        [userID, classID, institutionID, exam_period]
      );

      if (gradeRecord.length === 0) {
        throw new CustomError.BadRequest(
          `Grade record not found for: student ${fullName}, class ${classID}, period ${exam_period}`
        );
      }

      const grade_id = gradeRecord[0].id;

      const questions = [];

      // Update questions' grades
      for (const [key, value] of Object.entries(grade)) {
        if (/^Q\d+$/i.test(key)) {
          const questionNumber = parseInt(key.slice(1), 10);
          const weight = weights[questionNumber - 1] || 0;

          await pool.query(
            `UPDATE questions 
           SET grade = ?, weight = ?
           WHERE grade_id = ? AND question_id = ?`,
            [value, weight, grade_id, questionNumber]
          );
          questions.push({
            question_id: questionNumber,
            grade: value,
            weight,
          });
        }
      }

      // Publish to RabbitMQ for syncing
      publishGradeSyncMessage("grades_updated", {
        grade: {
          id: grade_id,
          grade: finalGrade,
          date_added: new Date().toISOString().split("T")[0],
          questions,
        },
      });
    }

    res
      .status(200)
      .json({ status: "success", message: "Grades updated succesfully!" });
  }
});

module.exports = uploadGrades;
