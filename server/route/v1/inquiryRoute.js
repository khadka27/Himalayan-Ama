const express = require("express");
const router = express.Router();
const inquiryController = require("../../controller/inquiryController.js");
const authMiddleware = require("../../middleware/checkUser.js");
const { rateLimit } = require("../../util/security");
const inquiryLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 8, message: "Too many messages. Please try again later or message us on WhatsApp." });

// Public routes
router.post("/", inquiryLimiter, inquiryController.createInquiry);

// Admin routes (Protected)
router.get("/", authMiddleware, inquiryController.getAllInquiries);

module.exports = router;
