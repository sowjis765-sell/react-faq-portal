// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");


// Get all users
router.get("/", async (req, res) => {
    // try block
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update User Role
router.put("/users/:id/role", async (req, res) => {
    // try block
    try {
        const user = await User.findByIdAnyUpdate(req.params.id, { role: req.body.role }, { new: true });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Approve User
router.put("users/:id/approve", async (req,res) => {
    // try block
    try {
        const user = await User.findByIdAndUpdate(req.params.id, { status: "active" }, { new: true });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Reject User
router.put("users/:id/reject", async (req,res) => {
    // try block
    try {
        const user = await User.findByIdAndUpdate(req.params.id, { status: "inactive" }, { new: true });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;