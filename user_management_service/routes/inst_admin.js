const { Router } = require("express");
const inst_admin = require("../controllers/inst_admin");
const authenticateAdmin = require("../middlewares/adminAuthentication");

const instadminRouter = Router();

instadminRouter.get("/inst_admin/:id", authenticateAdmin, inst_admin);

module.exports = instadminRouter;