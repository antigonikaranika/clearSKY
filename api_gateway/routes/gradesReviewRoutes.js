const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  healthcheck,
  review,
  reply,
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
    const response = await review(req.body, req);
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/reply",
  asyncHandler(async (req, res) => {
    const response = await reply(req.body, req);
    res.status(response.status).send(response.data);
  })
);

module.exports = router;
