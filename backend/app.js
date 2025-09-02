const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => {
        console.log("⚠️  MongoDB connection failed, but server will continue running");
        console.log("   This is normal for development without MongoDB installed");
        console.log("   Error:", err.message);
    });

// 📦 Routes Import
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const subcategoryRoutes = require("./routes/subcategoryRoutes");
const expenseRoutes = require("./routes/expenseRoutes"); // ✅ Added

// 🧪 Root API Check
app.get("/", (req, res) => {
    res.json({
        message: "Expense Management API",
        version: "1.0.0",
        status: "running",
        endpoints: {
            test: "/api/test",
            auth: "/api/auth/*",
            users: "/api/users",
            categories: "/api/categories",
            subcategories: "/api/subcategories",
            expenses: "/api/expenses" // ✅ Added
        },
        timestamp: new Date().toISOString()
    });
});

// 🔗 Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/subcategories", subcategoryRoutes);
app.use("/api/expenses", expenseRoutes); // ✅ Added

// 🧪 Test Endpoint
app.get("/api/test", (req, res) => {
    res.json({
        message: "Backend is running!",
        timestamp: new Date().toISOString(),
        status: "success"
    });
});

// 🚀 Launch Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`🧪 Test endpoint:     http://localhost:${PORT}/api/test`);
    console.log(`🔐 Auth endpoints:   http://localhost:${PORT}/api/auth/*`);
    console.log(`👤 Users endpoint:   http://localhost:${PORT}/api/users`);
    console.log(`📁 Categories:       http://localhost:${PORT}/api/categories`);
    console.log(`📂 Subcategories:    http://localhost:${PORT}/api/subcategories`);
    console.log(`💸 Expenses:         http://localhost:${PORT}/api/expenses`);
});
