const { Router } = require("express");
const newReview = require("../controllers/newReview");
const authenticateUser = require("../middlewares/userAuthentication");

const reviewRouter = Router();

reviewRouter.post("/new", authenticateUser, newReview);

module.exports = reviewRouter;
