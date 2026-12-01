// routers/faqRouters.js

const express = require("express");
const { authorize } = require("../middleware/adminAuth");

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
// router.post("/", async (req, res) => {
//     try {
//         // try block
//         const faq = await FAQ.create(req.body);
//         res.status(201).json(faq);
//     } catch(error) {
//         // error
//         res.status(500).json({ message: error.message });
//     }
// });

// Create FAQ Permissions
router.post("/", authorize(["admin", "user"]), async (req, res) => {
    try {
        // try block
        const faq = await FAQ.create(req.body);
        res.status(201).json(faq);
    } catch(error) {
        // error
        res.status(500).json({ message: error.message });
    }
});

// // Update FAQ Permissions
router.put("/:id", authorize(["admin", "user"]), async (req, res) => {
    try {
        // try block
        const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(faq);
    } catch(error) {
        // error
        res.status(500).json({ message: error.message });
    }
});

// // Delete FAQ Permissions
router.delete("/:id", authorize(["admin", "user"]), async (req, res) => {
    try {
        // try block
        await FAQ.findByIdAndDelete(req.params.id);
        res.json({ message: "FAQ deleted successfully" });
    } catch(error) {
        // error
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;