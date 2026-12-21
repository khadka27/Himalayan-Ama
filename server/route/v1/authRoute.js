const express = require("express");
const router = express.Router();
const authController = require("../../controller/authController.js");
const { rateLimit } = require("../../util/security");

// 10 attempts per 15 minutes per IP.
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: "Too many sign-in attempts. Try again in 15 minutes." });

router.post("/login", loginLimiter, authController.login);
// Public signup was removed: it let anyone create a staff account.
// New admins are created by the owner from the admin panel (POST /api/v1/user).

module.exports = router;
