const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getInstructorGrades = asyncHandler(async (req, res) => {
  const { instructor_id } = req.params;

  if (!instructor_id || isNaN(instructor_id)) {
    throw new BadRequest("Valid instructor ID is required.");
  }

  const [rows] = await pool.execute(
    `select grades.id from grades join classes_users on grades.class_id = classes_users.class_id 
    where classes_users.user_id = ? and grades.status=false;`,
    [instructor_id]
  );

  if (rows.length === 0) {
    throw new NoContent();
  }

  const gradeIds = rows.map((row) => row.id);

  res.status(200).json({
    status: "success",
    gradeIDs: gradeIds,
  });
});

module.exports = getInstructorGrades;
