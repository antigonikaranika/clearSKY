const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getStudentClasses = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    throw new BadRequest("Valid student ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT 
      c.id AS class_id,
      c.name AS class_name,
      c.institution_id AS institution_id,
      g.status AS grade_status
    FROM classes c
    JOIN classes_users cu 
      ON c.id = cu.class_id AND c.institution_id = cu.class_institution_id
    LEFT JOIN grades g 
      ON g.user_id = cu.user_id 
      AND g.class_id = cu.class_id 
      AND g.class_institution_id = cu.class_institution_id
    WHERE cu.user_id = ?;
`,
    [id]
  );

  if (rows.length === 0) {
    throw new NoContent("Student is not enrolled in any classes.");
  }

  res.status(200).json({
    status: "success",
    student_id: id,
    classes: rows,
  });
});

module.exports = getStudentClasses;
