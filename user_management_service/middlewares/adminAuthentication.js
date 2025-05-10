const jwt = require("jsonwebtoken");
const CustomError = require("../customErrors");
const AsyncHandler = require("express-async-handler");
const pool = require("../db");

const authenticateAdmin = AsyncHandler(async (req, res, next) => {
  const token = req.headers["x-observatory-auth"];

  if (!token) {
    throw new CustomError.NotAuthorized("Not authorized action");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw new CustomError.NotAuthorized("Invalid or expired token");
  }

  const username = decoded.username;

  if (username == "admin") {
    const [user] = await pool.execute(
      "SELECT username, password FROM admin WHERE username = ?",
      [username]
    );

    if (user.length === 0) {
      throw new CustomError.NotAuthorized("Not authorized action");
    }
  } else {
    const id = decoded.id;

    const [rows] = await pool.query(
      "SELECT role_id FROM users WHERE id = ? and username= ?",
      [id, username]
    );

    if (rows.length === 0) {
      throw new CustomError.NotAuthorized("Not authorized action");
    }
    const roleId = rows[0].role_id;

    if (roleId !== 3) {
      throw new CustomError.NotAuthorized("Admin privileges required");
    }
  }

  next();
});

module.exports = authenticateAdmin;
