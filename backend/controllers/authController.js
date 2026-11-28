// backend/controllers/authController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

// Register User
exports.register = async (req, res) => {
    try {
        // try block
        const { name, email, mobile, password, } = req.body;

        const existingUser = await User.findOne({
            $or: [ {email}, {mobile}]
        });

        if (existingUser) {
            return res.status(400).json({message: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const emailOTP = Math.floor(100000 + Math.random() * 900000).toString();

        const mobileOTP = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await User.create({
            name, email, mobile, password: hashedPassword, emailOTP, mobileOTP
        });

        await sendEmail(email, emailOTP);

        res.status(201).json({ message: "Registration successful . OTP sent." });
    } catch (error) {
        // error block
        res.status(500).json({ message: error.message });
    }
};

// Verify Email OTP
exports.verifyEmailOTP = async (req, res) => {
    try {
        // try block
        const { email, otp } = req.body;
        
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found "});
        }

        if (user.emailOTP !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        user.emailVerified = true;
        user.emailOTP = null;

        await user.save();

        res.json({ message: "Email verified Successfully "});
        console.log(req.body);
    } catch (error) {
        // catch block
        res.status(500).json({ message: error.message });
    }
};

// Verify Mobile OTP
exports.verifyMobileOTP = async (req, res) => {
    try {
        // Try block
        const { mobile, otp } = req.body;

        const user = await User.findOne({ mobile });

        if (!user) {
            return res.status(404).json({ message: "User not found "});
        }

        if (user.mobileOTP !== otp) {
            return res.status(400).json({ message: "Invalid Mobile OTP "});
        }

        user.mobileVerified = true;
        user.mobileOTP = null;

        await user.save();

        res.json({ message: "Mobile verified successfully "});
    } catch (error) {
        // error block
        res.status(500).json({ message: error.message });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        // Try block
        const { email, password } = req.body;
        console.log("+++++++++++++++++++++");
        console.log("+++++++++++++++++++++");
        console.log("Email", email);
        console.log("Password", password);

        const user = await User.findOne({ email });

        console.log("User", user)

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials "});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        console.log("isMatch", isMatch);
        console.log("+++++++++++++++++++++");
        console.log("+++++++++++++++++++++");

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        if (!user.emailVerified) {
            return res.status(400).json({ message: "Please verify your eamil" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d"}
        );

        res.json({ token, role: user.role, name: user.name });
    } catch (error) {
        // error block
        res.status(500).json({ message: error.message });
    }
};

// Resend OTP
exports.resendOTP = async (req, res) => {
    try {
        // Try block
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found "});
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.emailOTP = otp;

        await user.save();

        await sendEmail(email, otp);

        res.json({ message: "OTP resent "});
    } catch (error) {
        // error block
        res.status(500).json({ message: error.message });
    }
};
