const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { BadRequest, NoContent } = require("../customErrors");

const getAllClasses = asyncHandler(async (req, res) => {
  const { institution_id } = req.params;

  if (!institution_id || isNaN(institution_id)) {
    throw new BadRequest("Valid institution ID is required.");
  }

  const [rows] = await pool.execute(
    `SELECT 
      c.id AS class_id,
      c.name AS class_name
    FROM classes c
    WHERE c.institution_id = ?;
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
