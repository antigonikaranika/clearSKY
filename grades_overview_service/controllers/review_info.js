const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getReviewInfo = asyncHandler(async (req, res) => {
    const { grade_id } = req.params;
  
    if (!grade_id || isNaN(grade_id)) {
      throw new BadRequest("Valid grade ID is required.");
    }
  
    const [rows] = await pool.execute(`
      SELECT c.name AS class_name, g.exam_period, g.user_id
      FROM grades g
      JOIN classes c ON g.class_id = c.id AND g.class_institution_id = c.institution_id
      WHERE g.id = ?;
    `, [grade_id]);
  
    if (rows.length === 0) {
        throw new NoContent();
    }
  
    const { class_name, exam_period, user_id } = rows[0];
  
    res.status(200).json({
        status: "success",
        class_name,
        exam_period,
        user_id,
    });
  });
  
  module.exports = getReviewInfo;
  