const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getAllClasses = asyncHandler(async (req, res) => {
  const { institution_id } = req.params;

  if (!institution_id || isNaN(institution_id)) {
    throw new BadRequest("Valid institution ID is required.");
  }

  const [rows] = await pool.execute(
    `   SELECT 
        c.id AS class_id,
        c.name AS class_name,
        g.exam_period,
        DATE_FORMAT(g.date_added, '%Y-%m-%d') AS date_added,
        DATE_FORMAT(g.date_finalized, '%Y-%m-%d') AS date_finalized
        FROM classes c
        JOIN grades g
        ON c.id = g.class_id AND c.institution_id = g.class_institution_id
        WHERE c.institution_id = ?
        GROUP BY c.id, c.name, g.exam_period, g.date_added, g.date_finalized;

`,
    [institution_id]
  );

  if (rows.length === 0) {
    throw new NoContent();
  }

  res.status(200).json({
    status: "success",
    classes: rows,
  });
});

module.exports = getAllClasses;
