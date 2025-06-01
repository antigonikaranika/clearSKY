const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest } = require("../customErrors");

const checkReview = asyncHandler(async (req, res) => {
  const { gradesIDs } = req.body;
  console.log(req.body);

  if (!Array.isArray(gradesIDs) || gradesIDs.length === 0) {
    throw new BadRequest("An array of grade IDs must be provided.");
  }

  const results = {};

  for (const grade_id of gradesIDs) {
    if (isNaN(grade_id)) {
      results[grade_id] = { error: "Invalid grade ID." };
      continue;
    }

    const [rows] = await pool.execute(
      `SELECT status, reply_text FROM reviews WHERE grade_id = ?`,
      [grade_id]
    );

    if (rows.length === 0) {
      results[grade_id] = { status: false };
    } else {
      results[grade_id] = { status: true };
    }
  }

  res.status(200).json({
    status: "success",
    reviews: results,
  });
});

module.exports = checkReview;
