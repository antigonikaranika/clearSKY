const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getGradesDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;  // grade id

  if (!id || isNaN(id)) {
    throw new BadRequest("Valid grade ID is required.");
  }

  const [rows] = await pool.execute(
`  SELECT 
    g.grade AS total_grade,
    q.question_id AS question_id,
    q.grade AS question_grade,
    q.weight AS question_weight
  FROM grades g
  JOIN questions q ON g.id = q.grade_id
  WHERE g.id = ?;
`,
    [id]
  );

  if (rows.length === 0) {
    throw new NoContent();
  }

  const questions = rows.map(row => ({
    question_id: row.question_id,
    question_grade: row.question_grade,
    question_weight: row.question_weight
  }));

  res.status(200).json({
    status: "success",
    total_grade: rows[0].total_grade,
    questions
  });
});

module.exports = getGradesDetails;
