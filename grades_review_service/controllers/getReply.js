const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getReply = asyncHandler(async (req, res) => {
  const { grade_id } = req.params;

  if (!grade_id || isNaN(grade_id)) {
    throw new BadRequest("A valid grade ID must be provided.");
  }

  const [rows] = await pool.execute(
    `SELECT status, reply_text FROM reviews WHERE grade_id = ?`,
    [grade_id]
  );

  if (rows.length === 0) {
    // No review found for this grade_id
    throw new BadRequest("No active review found for the specified grade.");
  }

  if (rows[0].status == false) {
    // Review exists but status indicates no active reply
    throw new NoContent("Reply is not yet available.");
  }

  res.status(200).json({
    status: "success",
    reply: {
      text: rows[0].reply_text,
    },
  });
});

module.exports = getReply;
