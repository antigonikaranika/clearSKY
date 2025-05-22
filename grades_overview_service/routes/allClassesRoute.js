const { Router } = require("express");
const getAllClasses = require("../controllers/all_classes");
const authenticateUser = require("../middlewares/userAuthentication");

const allClassesRouter = Router();

allClassesRouter.get("/all_classes/:institution_id", authenticateUser, getAllClasses);

module.exports = allClassesRouter;