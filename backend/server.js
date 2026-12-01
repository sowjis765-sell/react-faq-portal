// server.js
const dotenv = require("dotenv").config();
// dotenv.config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRouter");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/technologies", require("./routes/technologyRoutes"));

app.use("/api/faqs", require("./routes/faqRouters"));

app.use("/api/auth", authRoutes);

app.use("/api/users", require("./routes/userRoutes"));

app.listen(process.env.PORT, () => {
    console.log(`Server Running on Port ${process.env.PORT}`);
});