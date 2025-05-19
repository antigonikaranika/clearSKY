const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  register,
  healthcheck,
  institutionsList,
  inst_name
} = require("../services/institutionsManagementService");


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
  "/list",
  asyncHandler(async (req, res) => {
    const response = await institutionsList(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/inst_name/:id",
  asyncHandler(async (req, res) => {
    const response = await inst_name(req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
