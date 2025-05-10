const { Router } = require("express");
const registerUser = require("../controllers/register");
const authenticateAdmin = require("../middlewares/adminAuthentication");

const registerRouter = Router();

registerRouter.post("/register", authenticateAdmin, registerUser);

module.exports = registerRouter;
