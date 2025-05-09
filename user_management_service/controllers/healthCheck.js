const pool = require("../db");

const healthCheck = async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check DB error:", error.message);
    res
      .status(500)
      .json({ status: "fail", database: "disconnected", error: error.message });
  }
};

module.exports = healthCheck;
