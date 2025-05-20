const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  healthcheck,
  getStudentInfo,
  getStudentClasses
} = require("../services/gradesOverviewService");

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/student/:id",
  asyncHandler(async (req, res) => {
    const response = await getStudentInfo(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
    "/classes/:id",
    asyncHandler(async (req, res) => {
      const response = await getStudentClasses(req);
      res.status(response.status).send(response.data);
    })
  );
  

module.exports = router;