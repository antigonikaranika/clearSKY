const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { publishUserSyncMessage } = require("../rabbitmq/publisher");
const { BadRequest, Conflict, InternalError } = require("../customErrors");

const registerUser = asyncHandler(async (req, res) => {
  const {
    full_name,
    username,
    password,
    email,
    role_id,
    reg_id,
    institution_id,
  } = req.body;

  // Input validation
  if (
    !username ||
    !password ||
    !role_id ||
    !full_name ||
    !institution_id ||
    !email
  ) {
    throw new BadRequest("All credentials should be provided");
  } else if (username == "admin") {
    throw new Conflict("Username already exists");
  }

  if (role_id == 1 && !reg_id)
    throw new BadRequest("All credentials should be provided");

  const hashedPassword = await bcrypt.hash(password, 10);

  let insertedId;
  try {
    const [result] = await pool.query(
      `INSERT INTO users (full_name, username, password, email, role_id, reg_id, institution_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        full_name,
        username,
        hashedPassword,
        email,
        role_id,
        reg_id,
        institution_id,
      ]
    );

    insertedId = result.insertId;

  } catch (err)  {
      if (err.code === "ER_DUP_ENTRY") {
        if (err.message.includes("users.username")) {
          throw new Conflict("Username already exists");
        }
        if (err.message.includes("users.unique_reg_id_per_institution")) {
          throw new Conflict(
            "A user with the same registration ID already exists in this institution"
          );
        }
      }

      throw new InternalError("Registration failed");
    }
  // Publish to RabbitMQ
  publishUserSyncMessage("user_inserted", {
    id: insertedId, // auto-generated ID
    full_name,
    username,
    password, // send raw password so the consumer can hash it again
    email,
    reg_id,
    role_id,
    institution_id,
  });  

  res.status(201).json({
    status: "success",
    message: "User registered successfully",
  });
});

module.exports = registerUser;
