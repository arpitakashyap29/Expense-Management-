// backend/controllers/userController.js
const User = require("../models/userModel");

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, "name email"); // Only return name & email
        res.status(200).json(users);
    } catch (err) {
        console.error("Error fetching users:", err.message);
        res.status(500).json({ msg: "Failed to fetch users" });
    }
};

module.exports = { getAllUsers };
