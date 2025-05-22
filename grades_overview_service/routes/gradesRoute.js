const { Router } = require("express");
const getGrades = require("../controllers/grades");
const authenticateUser = require("../middlewares/userAuthentication");

const gradesRouter = Router();

gradesRouter.get("/grades/:student_id/:class_id", authenticateUser, getGrades);

module.exports = gradesRouter;