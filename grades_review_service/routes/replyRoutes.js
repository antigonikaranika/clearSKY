const { Router } = require("express");
const newReply = require("../controllers/newReply");
const getReply = require("../controllers/getReply");
const authenticateUser = require("../middlewares/userAuthentication");

const replyRouter = Router();

replyRouter.post("/reply", authenticateUser, newReply);
replyRouter.get("/reply/:grade_id", authenticateUser, getReply);

module.exports = replyRouter;
