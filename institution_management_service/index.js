const express = require("express");
const app = express();
const bodyParser = require("body-parser");
var cors = require("cors");

// Import custom error handling middleware
const errorHandler = require("./middlewares/errorHandler");
const checkOrigin = require("./middlewares/checkOrigin");

const allowedOrigin = "http://api-gateway:4000"; // API Gateway URL

// Apply CORS (for browser clients)
app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Import route handlers
const healthRouter = require("./routes/healthRoute");
const registerRouter = require("./routes/registerRoute");
const institutionsRouter = require("./routes/institutionsRoute");
const instnameRouter = require("./routes/inst_name");

// Apply origin check for all incoming requests
app.use(checkOrigin("api-gateway"));

// Middleware to parse JSON data in request bodies
app.use(express.json());

// Middleware to parse URL-encoded data in request bodies
app.use(bodyParser.urlencoded({ extended: true }));

// Define routes for different API endpoints
app.use("/institutions", healthRouter);
app.use("/institutions", registerRouter);
app.use("/institutions", institutionsRouter);
app.use("/institutions", instnameRouter);

// Define the port on which the app will listen
const PORT = 4002;

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}!`);
});

// Error handler middleware to catch and handle any errors
app.use(errorHandler);
