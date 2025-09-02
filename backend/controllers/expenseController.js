const Expense = require("../models/expenseModel");

// ➕ Create Expense
exports.createExpense = async (req, res) => {
    try {
        const { title, amount, date, category, subcategory, notes } = req.body;

        // ✅ Extract user ID from middleware
        const userId = req.user?._id;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        // ✅ Basic validation
        if (!title || !amount || !date || !category || !subcategory) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const expense = new Expense({
            user: userId,
            title,
            amount,
            date,
            category,
            subcategory,
            notes,
        });

        await expense.save();
        res.status(201).json(expense);
    } catch (error) {
        console.error("❌ Error creating expense:", error);
        res.status(500).json({ message: "Error creating expense", error: error.message });
    }
};

// 📄 Get All Expenses for a User
exports.getExpenses = async (req, res) => {
    try {

        const userId = req.user?._id;
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const expenses = await Expense.find({ user: userId })
            .populate("category", "name")
            .populate("subcategory", "name")
            .sort({ date: -1 });

        console.log("▶️ Populated expenses:", expenses); // ✅ Add this

        res.json(expenses);
    } catch (error) {
        console.error("❌ Error fetching expenses:", error);
        res.status(500).json({ message: "Error fetching expenses", error: error.message });
    }
};

// ✏️ Update Expense
exports.updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, amount, date, category, subcategory, notes } = req.body;
        const userId = req.user?._id;

        // ✅ Validate required fields
        if (!title || !amount || !date || !category || !subcategory) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const updatedExpense = await Expense.findOneAndUpdate(
            { _id: id, user: userId },
            { title, amount, date, category, subcategory, notes },
            { new: true }
        );

        if (!updatedExpense) {
            return res.status(404).json({ message: "Expense not found or unauthorized" });
        }

        res.json(updatedExpense);
    } catch (error) {
        console.error("❌ Error updating expense:", error);
        res.status(500).json({ message: "Error updating expense", error: error.message });
    }
};

// 🗑️ Delete Expense
exports.deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user?._id;

        const deleted = await Expense.findOneAndDelete({ _id: id, user: userId });
        if (!deleted) {
            return res.status(404).json({ message: "Expense not found or unauthorized" });
        }

        res.json({ message: "Expense deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting expense:", error);
        res.status(500).json({ message: "Error deleting expense", error: error.message });
    }
};
