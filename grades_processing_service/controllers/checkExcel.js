const fs = require("fs");
const xlsx = require("xlsx");
const pool = require("../db");

require("dotenv").config();

const CustomError = require("../customErrors");
const asyncHandler = require("express-async-handler");

const checkExcel = asyncHandler(async (req, res) => {
  const xlsxFile = req.file;
  const { institutionID, courseName, examPeriod, numOfGrades, status } =
    req.body;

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

  // Validate number of grades
  if (grades.length !== parseInt(numOfGrades, 10)) {
    fs.unlinkSync(xlsxFile.path);
    throw new CustomError.BadRequest(
      `The number of grades in the Excel file (${grades.length}) does not match the expected number (${numOfGrades}).`
    );
  }

  // Normalize expected course name
  const normalizedExpectedCourseName = courseName.trim().toLowerCase();
  const normalizedExpectedExamPeriod = examPeriod.trim().toLowerCase();

  const raw_class_id = grades[0]["Τμήμα Τάξης"];
  const exam_period = grades[0]["Περίοδος δήλωσης"];
  const class_id_match = raw_class_id.match(/\((\d+)\)/);
  const classID = class_id_match ? parseInt(class_id_match[1], 10) : null;

  const [gradeResult] = await pool.query(
    `SELECT id, status FROM grades WHERE class_id = ? AND class_institution_id = ? AND exam_period = ? LIMIT 1;`,
    [classID, institutionID, exam_period]
  );

  if (status === "temp") {
    if (gradeResult.length > 0 && gradeResult[0].status === 0) {
      throw new CustomError.BadRequest(
        `Temporary grades have already been submitted.`
      );
    } else if (gradeResult.length > 0 && gradeResult[0].status === 1) {
      throw new CustomError.BadRequest(
        `Final grades have already been submitted. No further changes allowed.`
      );
    }
  } else if (status === "final") {
    if (gradeResult.length > 0 && gradeResult[0].status === 1) {
      throw new CustomError.BadRequest(
        `Final grades have already been submitted.`
      );
    } else if (gradeResult.length === 0) {
      throw new CustomError.BadRequest(
        `You must upload temporary grades before submitting final grades.`
      );
    }
  }

  // Validate consistency of class name and exam period
  for (const grade of grades) {
    const rawClass = grade["Τμήμα Τάξης"];
    const period = grade["Περίοδος δήλωσης"];
    const email = grade["Ακαδημαϊκό E-mail"];
    const regID = grade["Αριθμός Μητρώου"];
    const fullName = grade["Ονοματεπώνυμο"];

    const classNameMatch = rawClass.match(/^(.*)\s\(\d+\)$/);
    const originalClassName = classNameMatch ? classNameMatch[1].trim() : null;
    const normalizedClassName = originalClassName
      ? originalClassName.toLowerCase()
      : null;

    if (
      !normalizedClassName ||
      normalizedClassName !== normalizedExpectedCourseName
    ) {
      fs.unlinkSync(xlsxFile.path);
      throw new CustomError.BadRequest(
        `Inconsistent course name: expected "${courseName}", found "${originalClassName}"`
      );
    }

    if (period.trim().toLowerCase() !== normalizedExpectedExamPeriod) {
      fs.unlinkSync(xlsxFile.path);
      throw new CustomError.BadRequest(
        `Inconsistent exam period: expected "${examPeriod}", found "${period}"`
      );
    }

    // Look up user_id from users table
    const [userResult] = await pool.query(
      `SELECT id FROM users WHERE email = ? AND reg_id = ? AND full_name = ? AND institution_id = ? `,
      [email, regID, fullName, institutionID]
    );

    if (userResult.length === 0) {
      fs.unlinkSync(xlsxFile.path);
      throw new CustomError.BadRequest(
        `Student not found: ${regID}, ${fullName}`
      );
    }
  }

  fs.unlinkSync(xlsxFile.path);

  res.status(200).json({
    status: "success",
    message: "Excel structure validated successfully.",
  });
});

module.exports = checkExcel;
