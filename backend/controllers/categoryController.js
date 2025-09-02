const Category = require("../models/categoryModel");

// ✅ Create a new category
exports.createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Category name is required" });
        }

        const category = new Category({
            name: name.trim(),
            user: req.user.id,
        });

        await category.save();
        res.status(201).json(category);
    } catch (error) {
        console.error("❌ Error creating category:", error);
        res.status(500).json({ message: "Error creating category", error: error.message });
    }
};

// ✅ Get all categories (with populated subcategories)
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({ user: req.user.id }).populate({
            path: "subcategories",
            select: "name", // only return subcategory name
        });

        res.json(categories);
    } catch (error) {
        console.error("❌ Error fetching categories:", error);
        res.status(500).json({ message: "Error fetching categories", error: error.message });
    }
};

// ✅ Update category
exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Category name is required" });
        }

        const category = await Category.findOneAndUpdate(
            { _id: id, user: req.user.id },
            { name: name.trim() },
            { new: true }
        );

        if (!category) {
            return res.status(404).json({ message: "Category not found or not authorized" });
        }

        res.json(category);
    } catch (error) {
        console.error("❌ Error updating category:", error);
        res.status(500).json({ message: "Error updating category", error: error.message });
    }
};

// ✅ Delete category
exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findOneAndDelete({
            _id: id,
            user: req.user.id,
        });

        if (!category) {
            return res.status(404).json({ message: "Category not found or not authorized" });
        }

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting category:", error);
        res.status(500).json({ message: "Error deleting category", error: error.message });
    }
};
