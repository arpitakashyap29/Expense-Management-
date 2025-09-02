const User = require("../models/userModel");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();

// ✅ Send OTP email
const sendEmail = async (email, otp) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_USER === "test@example.com") {
            console.log(`📧 Development mode: OTP for ${email} is ${otp}`);
            return true;
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Expense Manager" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Your OTP Code",
            text: `Your OTP is: ${otp}`,
        });

        return true;
    } catch (error) {
        console.error("Email error:", error.message);
        console.log(`📧 Email failed, but OTP for ${email} is ${otp}`);
        return true;
    }
};

// ✅ Register or re-register if not verified
exports.register = async (req, res) => {
    const { name, email } = req.body;

    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(500).json({ msg: "Database not connected." });
        }

        let user = await User.findOne({ email });
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins

        if (user) {
            if (user.isVerified) {
                return res.status(400).json({ msg: "User already exists and verified." });
            }

            // Not verified — resend OTP
            user.name = name;
            user.otp = otp;
            user.otpExpiresAt = otpExpiresAt;
            await user.save();

            await sendEmail(email, otp);
            return res.status(200).json({ msg: "OTP re-sent to email" });
        }

        // New user
        user = new User({ name, email, otp, otpExpiresAt });
        await user.save();

        await sendEmail(email, otp);
        res.status(201).json({
            msg: "OTP sent to email",
            otp: process.env.NODE_ENV === "development" ? otp : undefined,
        });
    } catch (err) {
        console.error("Registration error:", err);
        res.status(500).json({ msg: "Error registering", error: err.message });
    }
};

// ✅ Verify OTP
exports.verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user || user.otp !== otp || user.otpExpiresAt < new Date()) {
            return res.status(400).json({ msg: "Invalid or expired OTP" });
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        res.json({ msg: "User verified successfully" });
    } catch (err) {
        console.error("OTP verification error:", err);
        res.status(500).json({ msg: "Error verifying OTP", error: err.message });
    }
};

// ✅ Login or resend OTP if not verified
exports.login = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ msg: "User not registered. Please register first." });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
        await user.save();

        await sendEmail(email, otp);

        if (!user.isVerified) {
            return res.status(200).json({ msg: "OTP re-sent. Please verify to proceed." });
        }

        res.status(200).json({
            msg: "Login OTP sent to email",
            otp: process.env.NODE_ENV === "development" ? otp : undefined,
        });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ msg: "Error during login", error: err.message });
    }
};

// ✅ Verify login OTP and return JWT
exports.loginVerify = async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user || user.otp !== otp || user.otpExpiresAt < new Date()) {
            return res.status(400).json({ msg: "Invalid or expired OTP" });
        }

        user.otp = null;
        user.otpExpiresAt = null;
        await user.save();

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });

        res.json({ msg: "Login successful", token });
    } catch (err) {
        console.error("Login verification error:", err);
        res.status(500).json({ msg: "Error verifying login", error: err.message });
    }
};
