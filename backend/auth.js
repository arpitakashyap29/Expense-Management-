const express = require("express");
const router = express.Router();
const { registerUser, verifyOTP, loginUser, loginVerify } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/verify-otp", verifyOTP);
router.post("/login", loginUser);
router.post("/login-verify", loginVerify);

module.exports = router;
