const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  login,
  logout,
  register,
  healthcheck,
  inst_admin,
  getUserInfo
} = require("../services/userManagementService");

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const response = await login(req.body);
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/logout",
  asyncHandler(async (req, res) => {
    const response = await logout(req.body, req);
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const response = await register(req.body, req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/inst_admin/:id",
  asyncHandler(async (req, res) => {
    const response = await inst_admin(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/info/:id",
  asyncHandler(async (req, res) => {
    const response = await getUserInfo(req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
