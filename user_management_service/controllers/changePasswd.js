const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, Conflict, InternalError } = require("../customErrors");

const changePassword = asyncHandler(async (req, res) => {
  const { username, new_password, reg_id } = req.body;

  // Input validation
  if (!username || !new_password || !reg_id) {
    throw new BadRequest("All credentials should be provided");
  }

  const hashedPassword = await bcrypt.hash(new_password, 10);

  await pool.query(
    `UPDATE users SET password = ? WHERE username = ? AND reg_id = ?`,
    [hashedPassword, username, reg_id]
  );
  res.status(200).json({
    status: "success",
    message: "User's password updated successfully.",
  });
});

module.exports = changePassword;
