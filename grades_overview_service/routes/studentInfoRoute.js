const { Router } = require("express");
const getStudentInfo = require("../controllers/student_info");
const authenticateUser = require("../middlewares/userAuthentication");

const studentRouter = Router();

studentRouter.get("/student/:id", authenticateUser, getStudentInfo);

module.exports = studentRouter;