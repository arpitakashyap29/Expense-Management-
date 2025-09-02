const express = require("express");
const router = express.Router();
const {
    register,
    verifyOtp,
    login,
    loginVerify,
} = require("../controllers/authController");

// @route   POST /register
router.post("/register", register);

// @route   POST /verify-otp
router.post("/verify-otp", verifyOtp);

// @route   POST /login
router.post("/login", login);

// @route   POST /login-verify
router.post("/login-verify", loginVerify);

module.exports = router;
