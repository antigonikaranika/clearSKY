const { Router } = require("express");
const loginUser = require("../controllers/login");
const logoutUser = require("../controllers/logout");
const authenticateUser = require("../middlewares/userAuthentication");

const authRouter = Router();

authRouter.post("/login", loginUser);
authRouter.post("/logout", authenticateUser, logoutUser);

module.exports = authRouter;
