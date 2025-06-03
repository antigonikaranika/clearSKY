const { Router } = require("express");
const getReviewInfo = require("../controllers/review_info");
const authenticateUser = require("../middlewares/userAuthentication");

const reviewInfoRouter = Router();

reviewInfoRouter.get("/review_info/:grade_id", authenticateUser, getReviewInfo);

module.exports = reviewInfoRouter;