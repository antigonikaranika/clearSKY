const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest } = require("../customErrors");

const newReview = asyncHandler(async (req, res) => {
  const { grade_id, review_text } = req.body;

  if (!grade_id) {
    throw new BadRequest("A valid grade ID is required to submit a review.");
  }

  if (!review_text || review_text.trim() === "") {
    throw new BadRequest(
      "Review text cannot be empty. Please provide your feedback."
    );
  }

  try {
    await pool.query(
      `INSERT INTO reviews (grade_id, review_text)
       VALUES (?, ?)`,
      [grade_id, review_text]
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new BadRequest("You have already submitted a review.");
    }
    throw error; // rethrow other errors
  }

  res.status(201).json({
    status: "success",
    message: "Your review has been submitted successfully.",
  });
});

module.exports = newReview;
