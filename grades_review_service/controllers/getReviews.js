const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getReviews = asyncHandler(async (req, res) => {
  const { gradeIDs } = req.body;

  if (!Array.isArray(gradeIDs) || gradeIDs.length === 0) {
    throw new BadRequest("No valid grade IDs list was provided.");
  }

  const placeholders = gradeIDs.map(() => "?").join(",");
  const [rows] = await pool.execute(
    `SELECT grade_id, review_text FROM reviews WHERE grade_id IN (${placeholders}) AND status=false`,
    gradeIDs
  );

  if (rows.length === 0) {
    // No review found for this grade_id
    throw new NoContent("No active reviews found.");
  }

  res.status(200).json({
    status: "success",
    reviews: rows,
  });
});

module.exports = getReviews;
