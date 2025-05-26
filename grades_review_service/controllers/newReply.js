const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest } = require("../customErrors");

const newReply = asyncHandler(async (req, res) => {
  const { grade_id, reply_text } = req.body;

  if (!grade_id) {
    throw new BadRequest("A valid grade ID is required to submit a reply.");
  }

  if (!reply_text || reply_text.trim() === "") {
    throw new BadRequest(
      "Reply text cannot be empty. Please provide your response."
    );
  }

  // Mark the review as replied (status = true)
  await pool.query(
    `UPDATE reviews SET status = true, reply_text = ? WHERE grade_id = ?`,
    [reply_text, grade_id]
  );

  res.status(201).json({
    status: "success",
    message: "Your reply has been submitted successfully.",
  });
});

module.exports = newReply;
