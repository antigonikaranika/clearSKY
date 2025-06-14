const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getStatisticsInfo = asyncHandler(async (req, res) => {
  const { class_id, exam_period } = req.params;

  if (!class_id || isNaN(class_id)) {
    throw new BadRequest("Valid class ID is required.");
  }

  if (!exam_period || typeof exam_period !== 'string' || exam_period.trim() === '') {
    throw new BadRequest("Valid exam period is required.");
  }

  const [hasUnfinalizedRows] = await pool.execute(
    `SELECT COUNT(*) AS unfinalized_count
     FROM grades
     WHERE class_id = ? AND exam_period = ? AND date_finalized IS NULL`,
    [class_id, exam_period]
  );
  
  const unfinalizedCount = Number(hasUnfinalizedRows[0].unfinalized_count || 0);
  
  if (unfinalizedCount > 0) {
    throw new NoContent(); // skip if even one grade is not finalized
  }  

  const fillMissingGrades = (gradesArray, maxGrade = 10) => {
    const filled = [];
    for (let grade = 0; grade <= maxGrade; grade++) {
      const found = gradesArray.find(g => g.grade_value === grade);
      filled.push({
        grade_value: grade,
        student_count: found ? found.student_count : 0,
      });
    }
    return filled;
  };

  const fillMissingQuestionGrades = (questionGradesArray, maxGrade = 10) => {
    const grouped = {};

    questionGradesArray.forEach(({ question_id, grade_value, student_count }) => {
      if (!grouped[question_id]) {
        grouped[question_id] = [];
      }
      grouped[question_id].push({ grade_value, student_count });
    });

    const filled = [];

    for (const [question_id, grades] of Object.entries(grouped)) {
      const fullGrades = [];
      for (let grade = 0; grade <= maxGrade; grade++) {
        const found = grades.find(g => g.grade_value === grade);
        fullGrades.push({
          grade_value: grade,
          student_count: found ? found.student_count : 0,
        });
      }
      filled.push({
        question_id: Number(question_id),
        grades: fullGrades,
      });
    }

    return filled;
  };

  const [totalGradesRows] = await pool.execute(
    `SELECT g.grade AS grade_value, COUNT(*) AS student_count
     FROM grades g
     WHERE g.class_id = ? AND g.exam_period = ?
     GROUP BY g.grade
     ORDER BY g.grade ASC`,
    [class_id, exam_period]
  );

  const [questionGradesRows] = await pool.execute(
    `SELECT q.question_id, q.grade AS grade_value, COUNT(*) AS student_count
     FROM questions q
     JOIN grades g ON q.grade_id = g.id
     WHERE g.class_id = ? AND g.exam_period = ?
     GROUP BY q.question_id, q.grade
     ORDER BY q.question_id ASC, q.grade ASC`,
    [class_id, exam_period]
  );

  if (totalGradesRows.length === 0 || questionGradesRows.length === 0) {
    throw new NoContent();
  }

  const filledTotalGrades = fillMissingGrades(totalGradesRows);
  const filledQuestionGrades = fillMissingQuestionGrades(questionGradesRows);

  res.status(200).json({
    status: "success",
    totalGrades: filledTotalGrades,
    questionGrades: filledQuestionGrades,
  });
});

module.exports = getStatisticsInfo;
