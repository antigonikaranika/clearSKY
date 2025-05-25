const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getUserInfo = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    throw new BadRequest("Valid user ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT full_name,username,email,reg_id,role_id,institution_id FROM users WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new NoContent("User not found.");
  }

  res.status(200).json({
    status: "success",
    student: rows[0],
  });
});

module.exports = getUserInfo;
