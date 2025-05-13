const pool = require("../db");
const { NoContent } = require("../customErrors");

const institutionsList = async (req, res) => {
    const [rows] = await pool.execute(`SELECT * FROM institutions`);

    if (rows.length === 0) {
        throw new NoContent("No institutions found.");
      } else {
        res.status(200).json(rows);
      }
};

module.exports = institutionsList;
