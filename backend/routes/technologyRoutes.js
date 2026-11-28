// routes/technologyRoutes.js

const express = require("express");
const router = express.Router();

const Technology = require("../models/Technology");
// Get
router.get("/", async (req, res) => {
    const technologies = await Technology.find();
    res.json(technologies);
});
// Post
router.post("/", async (req, res) => {
    try {
        // try block
        const technology = await Technology.create(req.body);
        res.status(201).json(technology);
    } catch (error) {
        // error block
        res.status(500).json({message: error.message});
    }
});

module.exports = router;