const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  healthcheck,
  getStatisticsInfo
} = require("../services/gradesStatisticsService");

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/statistics_info/:class_id/:exam_period",
  asyncHandler(async (req, res) => {
    const response = await getStatisticsInfo(req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;