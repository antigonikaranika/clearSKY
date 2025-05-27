const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getGrades = asyncHandler(async (req, res) => {
  const { student_id } = req.params;

  if (!student_id || isNaN(student_id)) {
    throw new BadRequest("Valid student ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT 
      g.id AS grade_id,
      g.exam_period AS exam_period,
      g.status AS grade_status,
      c.id AS class_id,
      c.name AS class_name
    FROM classes c
    JOIN classes_users cu 
      ON c.id = cu.class_id AND c.institution_id = cu.class_institution_id
    INNER JOIN grades g 
      ON g.user_id = cu.user_id 
      AND g.class_id = cu.class_id 
      AND g.class_institution_id = cu.class_institution_id
    WHERE cu.user_id = ? 
  ;
`,
    [student_id]
  );

  if (rows.length === 0) {
    throw new NoContent();
  }

  res.status(200).json({
    status: "success",
    grades: rows
  });
});

module.exports = getGrades;
