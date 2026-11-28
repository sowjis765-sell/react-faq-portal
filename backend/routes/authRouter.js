// routes/authRouter.js

const express = require("express");
const router = express.Router();

const {
    register, login, verifyEmailOTP, verifyMobileOTP, resendOTP
} = require("../controllers/authController");

router.post("/register", register);

router.post("/verify-email", verifyEmailOTP);

router.post("/verify-mobile", verifyMobileOTP);

router.post("/login", login);

router.post("/resend-otp", resendOTP);

module.exports = router;