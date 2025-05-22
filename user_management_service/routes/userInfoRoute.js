const { Router } = require("express");
const getUserInfo = require("../controllers/user_info");
const authenticateUser = require("../middlewares/userAuthentication");

const userRouter = Router();

userRouter.get("/info/:id", authenticateUser, getUserInfo);

module.exports = userRouter;