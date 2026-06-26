const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const {
  createBooking,
  getBookings,
  getBookingById,
  confirmBooking,
  updateBookingStatus,
} = require("../controllers/booking.controller");

// User
router.post("/", authMiddleware, createBooking);
router.get("/", authMiddleware, getBookings);
router.get("/:id", authMiddleware, getBookingById);

// Admin
router.patch(
  "/:id/confirm",
  authMiddleware,
  adminMiddleware,
  confirmBooking
);

router.patch(
  "/:id/status",
  authMiddleware,
  adminMiddleware,
  updateBookingStatus
);

module.exports = router;