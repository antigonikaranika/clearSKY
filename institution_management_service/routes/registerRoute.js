const { Router } = require("express");
const authenticateAdmin = require("../middlewares/adminAuthentication");
const registerInst = require("../controllers/inst_register");

const registerRouter = Router();

registerRouter.post("/register_inst", authenticateAdmin, registerInst);

module.exports = registerRouter;
