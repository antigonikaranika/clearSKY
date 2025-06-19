const express = require("express");
const fs = require("fs");
const multer = require("multer");
const path = require("path");
const asyncHandler = require("express-async-handler");

const router = express.Router();
const {
  healthcheck,
  upload,
  checkExcel,
} = require("../services/gradesProcessingService");
const uploadMiddleware = multer({ dest: "./uploads/" });

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

router.get(
  "/healthcheck",
  asyncHandler(async (req, res) => {
    const response = await healthcheck();
    res.status(response.status).send(response.data);
  })
);

router.post(
  "/check",
  uploadMiddleware.single("xlsxFile"),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res
        .status(400)
        .json({ status: "failed", info: "No file uploaded" });
    }

    try {
      const response = await checkExcel(req.file, req);
      res.status(response.status).send(response.data);
    } catch (err) {
      res.status(err.response?.status || 500).json({
        status: err.response.data.status,
        info: err.response.data.info || "Upload failed",
      });
    } finally {
      fs.unlink(req.file.path, (err) => {
        if (err) {
          console.error("Failed to delete uploaded file:", err);
        }
      });
    }
  })
);

router.post(
  "/upload",
  uploadMiddleware.single("xlsxFile"),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res
        .status(400)
        .json({ status: "failed", info: "No file uploaded" });
    }

    try {
      const response = await upload(req.file, req);
      res.status(response.status).send(response.data);
    } catch (err) {
      res.status(err.response?.status || 500).json({
        status: err.response.data.status,
        info: err.response.data.info || "Upload failed",
      });
    } finally {
      fs.unlink(req.file.path, (err) => {
        if (err) {
          console.error("Failed to delete uploaded file:", err);
        }
      });
    }
  })
);

module.exports = router;
