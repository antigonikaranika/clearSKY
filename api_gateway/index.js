const express = require("express");
const app = express();
const usersRoutes = require("./routes/usersManagementRoutes");
const institutionsRoutes = require("./routes/institutionsManagementRoutes");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", usersRoutes); // Mount auth-related routes
app.use("/institutions", institutionsRoutes);

app.use(errorHandler); // Centralized error handler

app.listen(4000, () => {
  console.log("API Gateway listening on port 4000");
});
