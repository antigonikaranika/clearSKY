const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { NoContent, BadRequest } = require("../customErrors");

const inst_name = asyncHandler(async (req, res) => {
     const { id } = req.params;

    if (!id || isNaN(id)) {throw new BadRequest("Id is missing.");}

    const [rows] = await pool.execute(
      `SELECT name
        FROM institutions
        WHERE id = ?;
`, [id]
      
    );

    if (rows.length === 0) {
        throw new NoContent();
      } 
    res.status(200).json({
        status: "success",
        institution_name: rows[0].name,
      });  
});  


module.exports = inst_name;
