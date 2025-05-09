const jwt = require("jsonwebtoken");
const pool = require("../db");
const bcrypt = require("bcryptjs");

const CustomError = require("../customErrors");
const asyncHandler = require("express-async-handler");

// Login user function
const loginUser = asyncHandler(async (req, res) => {
  const { username, password } = req.body; // Extract username and password from request body

  // Check if both username and password are provided
  if (!username || !password) {
    throw new CustomError.BadRequest("Credentials are required");
  }

  if (username == "admin") {
    const [user] = await pool.execute(
      "SELECT username, password FROM admin WHERE username = ?",
      [username]
    );

    // If the user is not found, return an error
    if (user.length === 0) {
      throw new CustomError.NotAuthorized("Invalid credentials");
    }

    // Check if the provided password matches the stored password
    const isMatch = await bcrypt.compare(password, user[0].password);
    if (!isMatch) {
      throw new CustomError.NotAuthorized("Invalid credentials");
    }

    // Generate a JWT token with the user's id and username as the payload
    const token = jwt.sign(
      { username: user[0].username },
      process.env.JWT_SECRET, // Secret key for JWT signing
      {
        expiresIn: "2h", // Token expires in 2 hours
      }
    );

    // Send the token in the response
    res.json({ token });
  } else {
    // Query the database to find the user by username
    const [user] = await pool.execute(
      "SELECT id,username,password FROM users WHERE username = ?",
      [username]
    );

    // If the user is not found, return an error
    if (user.length === 0) {
      throw new CustomError.NotAuthorized("Invalid credentials");
    }

    // Check if the provided password matches the stored password
    // const isMatch = await bcrypt.compare(password, user[0].password);
    // if (!isMatch) {
    //   throw new CustomError.NotAuthorized("Invalid credentials");
    // }

    if (password != user[0].password) {
      throw new CustomError.NotAuthorized("Invalid credentials");
    }

    // Generate a JWT token with the user's id and username as the payload
    const token = jwt.sign(
      { id: user[0].id, username: user[0].username },
      process.env.JWT_SECRET, // Secret key for JWT signing
      {
        expiresIn: "2h", // Token expires in 2 hours
      }
    );

    // Send the token in the response
    res.json({ token });
  }
});

// Exporting login and logout functions for use in other parts of the application
module.exports = loginUser;
