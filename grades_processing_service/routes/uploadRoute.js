const { Router } = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const uploadGrades = require("../controllers/uploadGrades");
const checkExcel = require("../controllers/checkExcel");
const authenticateUser = require("../middlewares/userAuthentication");

const uploadRouter = Router();

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer setup
const upload = multer({ dest: uploadDir });

uploadRouter.post(
  "/check",
  authenticateUser,
  upload.single("xlsxFile"),
  checkExcel
);

uploadRouter.post(
  "/upload",
  authenticateUser,
  upload.single("xlsxFile"),
  uploadGrades
);

module.exports = uploadRouter;
