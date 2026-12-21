const express = require("express");
const router = express.Router();
const bookingController = require("../../controller/bookingController.js");
const authMiddleware = require("../../middleware/checkUser.js")
const { optionalAuth } = require("../../middleware/auth")
const { rateLimit } = require("../../util/security")

// Each request emails the guest and the owner: cap it hard per IP.
const submitLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 5, message: "Too many booking requests. Please message us on WhatsApp instead." })

// Public route to book
router.post("/", submitLimiter, bookingController.addBooking);
router.get("/flat/:flatId", optionalAuth, bookingController.getBookingsByFlat);

// Admin routes
router.get("/", authMiddleware, bookingController.getAllBookings);
router.patch("/status", authMiddleware, bookingController.updateBookingStatus);
router.delete("/:id", authMiddleware, bookingController.deleteBooking);

module.exports = router;
