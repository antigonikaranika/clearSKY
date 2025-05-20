const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { NoContent, BadRequest } = require("../customErrors");

const getStudentInfo = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    throw new BadRequest("Valid student ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT * FROM users WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new NoContent("Student not found.");
  }

  res.status(200).json({
    status: "success",
    student: rows[0],
  });
});

module.exports = getStudentInfo;
