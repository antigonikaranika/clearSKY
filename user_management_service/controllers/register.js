const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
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

  if ((role_id == 1 || role_id == 2) && !reg_id)
    throw new BadRequest("All credentials should be provided");

  const hashedPassword = await bcrypt.hash(password, 10);

  await pool
    .query(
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
    )
    .catch((err) => {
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
    });

  res.status(201).json({
    status: "success",
    message: "User registered successfully",
  });
});

module.exports = registerUser;
