const { Router } = require("express");
const getStatisticsInfo = require("../controllers/statistics_info");
const authenticateUser = require("../middlewares/userAuthentication");

const statisticsInfoRouter = Router();

statisticsInfoRouter.get("/statistics_info/:class_id/:exam_period", authenticateUser, getStatisticsInfo);

module.exports = statisticsInfoRouter;