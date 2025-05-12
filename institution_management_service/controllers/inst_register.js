const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, Conflict, InternalError } = require("../customErrors");

const registerInst = asyncHandler(async (req, res) => {
  const {
    name,
    street_address,
    city,
    zip_code
  } = req.body;

  // Input validation
  if (
    !name ||
    !street_address ||
    !city ||
    !zip_code
  ) {
    throw new BadRequest("All credentials should be provided");
  }

  await pool
    .query(
      `INSERT INTO institutions (name, street_address, city, zip_code)
       VALUES (?, ?, ?, ?)`,
      [
        name, 
        street_address, 
        city, 
        zip_code
      ]
    )
    .catch((err) => {
      if (err.code === "ER_DUP_ENTRY") {
        if (err.message.includes("institutions.name")) {
          throw new Conflict("Institution already exists");
        }
      }

      throw new InternalError("Registration failed");
    });

  res.status(201).json({
    status: "success",
    message: "Institution registered successfully",
  });
});

module.exports = registerInst;
