// backend/utils/sendEmail.js
const nodemailer = require("nodemailer");

const sendEmail = async (email, otp) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    console.log("EMAIL", process.env.EMAIL)
    console.log("EMAIL_PASSWORD", process.env.EMAIL_PASSWORD)

    await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: "FAQ Portal Verification OTP",
        html: `
            <h2>Email Verification</h2>
            <p>Your OTP is :</p>
            <h1>${otp}</h1>
        `
    });
};

module.exports = sendEmail;