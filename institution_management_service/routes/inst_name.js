const { Router } = require("express");
const inst_name = require("../controllers/inst_name");

const instnameRouter = Router();

instnameRouter.get("/inst_name/:id", inst_name);

module.exports = instnameRouter;