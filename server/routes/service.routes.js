const express = require("express");
const {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
} = require("../controllers/service.controller");

const upload = require("../service/multer.service");
const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const router = express.Router();

// Public Routes
router.get("/", getAllServices);
router.get("/:id", getServiceById);

// Admin Routes
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  createService
);

router.put(
  "/update/:id",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  updateService
);

router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteService
);

module.exports = router;