// routes/authRouter.js

const express = require("express");
const router = express.Router();

const {
    register, login, verifyEmailOTP, verifyMobileOTP, resendOTP
} = require("../controllers/authController");

// Register User
router.post("/register", register);
// Email OTP verification route
router.post("/verify-email", verifyEmailOTP);
// Mobile OTP verification route
router.post("/verify-mobile", verifyMobileOTP);
// Login User
router.post("/login", login);
// Resend OTP
router.post("/resend-otp", resendOTP);

module.exports = router;