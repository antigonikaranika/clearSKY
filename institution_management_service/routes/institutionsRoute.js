const { Router } = require("express");
const authenticateAdmin = require("../middlewares/adminAuthentication");
const institutionsList = require("../controllers/list_institutions");

const institutionsRouter = Router();

institutionsRouter.get("/list", authenticateAdmin, institutionsList);

module.exports = institutionsRouter;