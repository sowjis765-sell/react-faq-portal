// routers/faqRouters.js

const express = require("express");

const router = express.Router();

const FAQ = require("../models/FAQ");
const Technology = require("../models/Technology");
// Get
router.get("/:slug", async (req, res) => {
    console.log("----")
    console.log(req.params.slug)
    console.log("---------")
    const technology = await Technology.findOne({slug: req.params.slug});
    const faqs = await FAQ.find({technologyId: technology._id});
    console.log("FAQs:", faqs);

    res.json(faqs);
});
// Post
router.post("/", async (req, res) => {
    try {
        // try block
        const faq = await FAQ.create(req.body);
        res.status(201).json(faq);
    } catch(error) {
        // error
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;