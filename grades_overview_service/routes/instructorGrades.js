const { Router } = require("express");
const getInstructorGrades = require("../controllers/instructorGrades");
const authenticateUser = require("../middlewares/userAuthentication");

const instructorGradesRouter = Router();

instructorGradesRouter.get(
  "/instructor/grades/:instructor_id",
  authenticateUser,
  getInstructorGrades
);

module.exports = instructorGradesRouter;
