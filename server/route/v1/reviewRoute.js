const express = require("express");
const router = express.Router()
const { rateLimit } = require("../../util/security")
const reviewLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 5, message: "Too many reviews from this connection. Please try later." });
const reviewController = require("../../controller/reviewController.js");
const authMiddleware = require("../../middleware/checkUser.js")

// Public routes
router.get("/publishable", reviewController.getPublishedReviews);
router.post("/", reviewLimiter, reviewController.addReview);

// Admin routes (Protected)
router.get("/", authMiddleware, reviewController.getAllReviews);
router.patch("/status", authMiddleware, reviewController.updateReviewStatus);
router.delete("/:id", authMiddleware, reviewController.deleteReview);

module.exports = router;