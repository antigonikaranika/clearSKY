const { Router } = require("express");
const inst_name = require("../controllers/inst_name");
const authenticateUser = require("../middlewares/userAuthentication");

const instnameRouter = Router();

instnameRouter.get("/inst_name/:id", authenticateUser, inst_name);

module.exports = instnameRouter;