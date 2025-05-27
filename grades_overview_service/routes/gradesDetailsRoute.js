const { Router } = require("express");
const getGradesDetails = require("../controllers/grades_details");
const authenticateUser = require("../middlewares/userAuthentication");

const gradesDetailsRouter = Router();

gradesDetailsRouter.get("/grades_details/:id", authenticateUser, getGradesDetails);

module.exports = gradesDetailsRouter;