const bcrypt = require("bcryptjs");
const pool = require("../db");
const asyncHandler = require("express-async-handler");
const { NoContent, BadRequest } = require("../customErrors");

const inst_admin = asyncHandler(async (req, res) => {
     const { id } = req.params;

    if (!id || isNaN(id)) {throw new BadRequest("Id is missing.");}

    const [rows] = await pool.execute(
      `SELECT institution_id
        FROM users u
        JOIN roles r ON u.role_id = r.id
        WHERE r.type = 'admin' AND u.id = ?;
`, [id]
      
    );

    if (rows.length === 0) {
        throw new NoContent("User is not an institution admin or doesn't exist.");
      } 
    res.status(200).json({
        status: "success",
        institution_id: rows[0].institution_id,
        institution_name: rows[0].institution_name
      });  
});  


module.exports = inst_admin;
