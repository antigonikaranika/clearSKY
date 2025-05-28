const { Router } = require("express");
const changePassword = require("../controllers/changePasswd");
const authenticateAdmin = require("../middlewares/adminAuthentication");

const changePasswdRouter = Router();

changePasswdRouter.post("/change/password", authenticateAdmin, changePassword);

module.exports = changePasswdRouter;
