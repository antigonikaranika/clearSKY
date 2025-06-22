const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { publishUserSyncMessage } = require("../rabbitmq/publisher");
const { BadRequest, Conflict, InternalError } = require("../customErrors");

const changePassword = asyncHandler(async (req, res) => {
  const { username, new_password, reg_id, role_id } = req.body;

  if (role_id == 1) {
    // Input validation
    if (!username || !new_password || !reg_id) {
      throw new BadRequest("All credentials should be provided");
    }

    // Get user ID (you need it for syncing)
    const [rows] = await pool.query(
      `SELECT id FROM users WHERE username = ? AND reg_id = ?`,
      [username, reg_id]
    );

    if (rows.length === 0) {
      throw new Conflict("User not found");
    }

    const userId = rows[0].id;

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await pool.query(`UPDATE users SET password = ? WHERE id = ?`, [
      hashedPassword,
      userId,
    ]);

    // Publish to RabbitMQ for syncing password change
    publishUserSyncMessage("user_updated", {
      id: userId,
      new_password, // send raw password so consumer hashes it
    });
  } else {
    // Input validation
    if (!username || !new_password) {
      throw new BadRequest("All credentials should be provided");
    }

    // Get user ID (you need it for syncing)
    const [rows] = await pool.query(`SELECT id FROM users WHERE username = ?`, [
      username,
    ]);

    if (rows.length === 0) {
      throw new Conflict("User not found");
    }

    const userId = rows[0].id;

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await pool.query(`UPDATE users SET password = ? WHERE id = ?`, [
      hashedPassword,
      userId,
    ]);

    // Publish to RabbitMQ for syncing password change
    publishUserSyncMessage("user_updated", {
      id: userId,
      new_password, // send raw password so consumer hashes it
    });
  }

  res.status(200).json({
    status: "success",
    message: "User's password updated successfully.",
  });
});

module.exports = changePassword;
