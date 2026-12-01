// models/User/User.js
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, },
        email: { type: String, required: true, unique: true, },
        mobile: { type: String, required: true, unique: true },
        password: { type: String, required: true, },
        role: { type: String, enum: ["admin", "user", "guest"], default: "guest", },
        emailVerified: { type: Boolean, default: false, },
        mobileVerified: { type: Boolean, default: false, },
        status: { type: String, enum: ["pending", "active", "inactive"], default: "pending", },
        emailOTP: String,
        mobileOTP: String,
    },
    { timestamps: true}
);

module.exports = mongoose.model("User", UserSchema);