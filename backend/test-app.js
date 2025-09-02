const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage for testing (instead of MongoDB)
const users = new Map();

// Mock email function for testing
const sendEmail = async (email, otp) => {
    console.log(`📧 Mock email sent to ${email} with OTP: ${otp}`);
    return Promise.resolve();
};

// Mock User model
class MockUser {
    constructor(data) {
        this.id = Date.now().toString();
        this.name = data.name;
        this.email = data.email;
        this.otp = data.otp;
        this.otpExpiresAt = data.otpExpiresAt;
        this.isVerified = data.isVerified || false;
    }

    save() {
        users.set(this.email, this);
        return Promise.resolve(this);
    }

    static findOne(query) {
        const user = users.get(query.email);
        return Promise.resolve(user || null);
    }
}

// Auth routes for testing
app.post("/api/auth/register", async (req, res) => {
    const { name, email } = req.body;

    try {
        const existing = await MockUser.findOne({ email });
        if (existing) return res.status(400).json({ msg: "User already exists" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // expires in 5 mins

        const user = new MockUser({ name, email, otp, otpExpiresAt });
        await user.save();
        await sendEmail(email, otp);

        res.status(201).json({ msg: "OTP sent to email", otp }); // Including OTP for testing
    } catch (err) {
        res.status(500).json({ msg: "Error registering", error: err.message });
    }
});

app.post("/api/auth/verify-otp", async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await MockUser.findOne({ email });
        if (!user || user.otp !== otp || user.otpExpiresAt < new Date()) {
            return res.status(400).json({ msg: "Invalid or expired OTP" });
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        res.json({ msg: "User verified successfully" });
    } catch (err) {
        res.status(500).json({ msg: "Error verifying OTP", error: err.message });
    }
});

app.post("/api/auth/login", async (req, res) => {
    const { email } = req.body;

    try {
        const user = await MockUser.findOne({ email });
        if (!user || !user.isVerified) {
            return res.status(400).json({ msg: "User not registered or not verified" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
        await user.save();
        await sendEmail(email, otp);

        res.json({ msg: "Login OTP sent to email", otp }); // Including OTP for testing
    } catch (err) {
        res.status(500).json({ msg: "Error during login", error: err.message });
    }
});

app.post("/api/auth/login-verify", async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await MockUser.findOne({ email });
        if (!user || user.otp !== otp || user.otpExpiresAt < new Date()) {
            return res.status(400).json({ msg: "Invalid or expired OTP" });
        }

        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "test-secret", {
            expiresIn: "1d",
        });

        res.json({ msg: "Login successful", token });
    } catch (err) {
        res.status(500).json({ msg: "Error verifying login", error: err.message });
    }
});

// Test endpoint to see all users (for debugging)
app.get("/api/test/users", (req, res) => {
    const userList = Array.from(users.values()).map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified
    }));
    res.json({ users: userList });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Test server running on http://localhost:${PORT}`);
    console.log(`📧 Mock email service enabled`);
    console.log(`💾 Using in-memory storage (no MongoDB required)`);
}); 