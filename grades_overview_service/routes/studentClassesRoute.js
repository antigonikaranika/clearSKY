const { Router } = require("express");
const getStudentClasses = require("../controllers/student_classes");
const authenticateUser = require("../middlewares/userAuthentication");

const studentClassesRouter = Router();

studentClassesRouter.get("/classes/:id", authenticateUser, getStudentClasses);

module.exports = studentClassesRouter;