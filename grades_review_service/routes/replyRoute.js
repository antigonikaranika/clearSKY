const { Router } = require("express");
const newReply = require("../controllers/newReply");
const authenticateUser = require("../middlewares/userAuthentication");

const replyRouter = Router();

replyRouter.post("/reply", authenticateUser, newReply);

module.exports = replyRouter;
