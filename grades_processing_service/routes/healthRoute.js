const { Router } = require("express");
const healthCheck = require("../controllers/healthCheck");

const healthRouter = Router();

healthRouter.get("/healthcheck", healthCheck);

module.exports = healthRouter;
