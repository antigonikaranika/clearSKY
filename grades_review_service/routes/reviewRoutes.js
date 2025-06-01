const { Router } = require("express");
const newReview = require("../controllers/newReview");
const getReviews = require("../controllers/getReviews");
const checkReview = require("../controllers/checkReview");
const authenticateUser = require("../middlewares/userAuthentication");

const reviewRouter = Router();

reviewRouter.post("/new", authenticateUser, newReview);
reviewRouter.post("/byGradeIds", authenticateUser, getReviews);
reviewRouter.post("/check", authenticateUser, checkReview);

module.exports = reviewRouter;
