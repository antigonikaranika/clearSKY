const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  healthcheck,
  getStudentClasses,
  getGrades,
  getAllClasses,
  getGradesDetails,
  getReviewInfo
} = require("../services/gradesOverviewService");

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/grades_details/:id",
  asyncHandler(async (req, res) => {
    const response = await getGradesDetails(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/grades/:student_id",
  asyncHandler(async (req, res) => {
    const response = await getGrades(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/all_classes/:institution_id",
  asyncHandler(async (req, res) => {
    const response = await getAllClasses(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/review_info/:grade_id",
  asyncHandler(async (req, res) => {
    const response = await getReviewInfo(req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
