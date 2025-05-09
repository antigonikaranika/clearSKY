const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const { login } = require("../services/userManagementService");

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const response = await login(req.body);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
