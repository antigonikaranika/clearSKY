const { Router } = require("express");
const healthCheck = require("../controllers/healthCheck");

const healthRouter = Router();

healthRouter.get("/health", healthCheck);

module.exports = healthRouter;
