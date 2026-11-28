const mongoose = require("mongoose");

const FQASchema = new mongoose.Schema({
    technologyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Technology",
        required: true,
    },

    // question: String,
    // answer: String,

    // technology: {
    //     type: String,
    //     required: true
    // },
    question: {
        type: String,
        required: true,
    },

    answer: {
        type: String,
        required: true,
    },
    
    mainFeatures: [String],
}, 
{
    timestamps: true
});

module.exports = mongoose.model("FAQ", FQASchema);