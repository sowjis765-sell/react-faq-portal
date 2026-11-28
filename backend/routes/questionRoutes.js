const express = require("express");
const router = express.Router();

const Question = require("../models/Question");
const Technology = require("../models/Technology");
const FAQ = require("../models/FAQ");

router.get("/technology/:technology", async (req, res) => {
    const faqs = await Technology.find({
        technology: req.params.technology,
    })
    res.json(faqs);
})

router.get("/", async (req, res) => {
    const questions = await FAQ.find();
    res.json(questions);
});

router.get("/:id", async (req, res) => {
    const question = await FAQ.findById(req.params.id);
    res.json(question);
});

router.post("/", async (req, res) => {
    const question = await FAQ.create(req.body);
    res.status(201).json(question);
});

router.put("/:id", async (req, res) => {
    const update = await FAQ.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(update);
});

router.delete("/:id", async (req, res) => {
    await FAQ.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted Successfulyy",
    });
});

module.exports = router;