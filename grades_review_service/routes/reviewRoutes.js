const { Router } = require("express");
const newReview = require("../controllers/newReview");
const getReviews = require("../controllers/getReviews");
const authenticateUser = require("../middlewares/userAuthentication");

const reviewRouter = Router();

reviewRouter.post("/new", authenticateUser, newReview);
reviewRouter.post("/byGradeIds", authenticateUser, getReviews);

module.exports = reviewRouter;
