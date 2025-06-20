const express = require("express");
const app = express();

const usersRoutes = require("./routes/usersManagementRoutes");
const institutionsRoutes = require("./routes/institutionsManagementRoutes");
const overviewRoutes = require("./routes/gradesOverviewRoutes");
const processingRoutes = require("./routes/gradesProcessingRoutes");
const reviewRoutes = require("./routes/gradesReviewRoutes");
const statisticsRoutes = require("./routes/gradesStatisticsRoutes");

const errorHandler = require("./middlewares/errorHandler");

var cors = require("cors");

const allowedOrigin = `http://${process.env.ALLOWED_ORIGIN}:3000`; // frontend URL

// Apply CORS
app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", usersRoutes); // Mount auth-related routes
app.use("/institutions", institutionsRoutes);
app.use("/overview", overviewRoutes);
app.use("/processing", processingRoutes);
app.use("/review", reviewRoutes);
app.use("/statistics", statisticsRoutes);

app.use(errorHandler); // Centralized error handler

app.listen(4000, () => {
  console.log("API Gateway listening on port 4000!");
});
