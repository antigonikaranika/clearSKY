const pool = require("../db");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const { NoContent } = require("../customErrors");

const institutionsList = asyncHandler (async (req, res)  => {
    const [rows] = await pool.execute(`SELECT * FROM institutions`);

    if (rows.length === 0) {
        throw new NoContent("No institutions found.");
      } else {
        res.status(200).json({status: "success", rows});
      }
});

module.exports = institutionsList;
