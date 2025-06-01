const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  healthcheck,
  getReply,
  newReply,
  newReview,
  getInstructorReviews,
  checkReview,
} = require("../services/gradesReviewService");

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/new",
  asyncHandler(async (req, res) => {
    const response = await newReview(req.body, req);
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/check",
  asyncHandler(async (req, res) => {
    const response = await checkReview(req);
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/reply",
  asyncHandler(async (req, res) => {
    const response = await newReply(req.body, req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/reply/:grade_id",
  asyncHandler(async (req, res) => {
    const response = await getReply(req);
    res.status(response.status).send(response.data);
  })
);

router.get(
  "/:instructor_id",
  asyncHandler(async (req, res) => {
    const response = await getInstructorReviews(req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
