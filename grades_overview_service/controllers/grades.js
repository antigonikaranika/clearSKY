const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getGrades = asyncHandler(async (req, res) => {
  const { student_id, class_id } = req.params;

  if (!student_id || isNaN(student_id)) {
    throw new BadRequest("Valid student ID is required.");
  }

  if (!class_id || isNaN(class_id)) {
    throw new BadRequest("Valid class ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT 
      g.id AS grade_id,
      g.grade AS overall_grade,
      g.exam_period,
      q.question_id,
      q.grade AS question_grade,
      q.weight AS question_weight
    FROM grades g
    LEFT JOIN questions q ON g.id = q.grade_id
    WHERE g.user_id = ? AND g.class_id = ?
  ;
`,
    [student_id, class_id]
  );

  if (rows.length === 0) {
    throw new NoContent();
  }

  res.status(200).json({
    status: "success",
    grades: rows,
  });
});

module.exports = getGrades;
