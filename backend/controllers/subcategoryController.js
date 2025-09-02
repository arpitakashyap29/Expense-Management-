const Subcategory = require("../models/subcategoryModel");
const Category = require("../models/categoryModel");

// ✅ Create Subcategory
exports.createSubcategory = async (req, res) => {
    try {
        const { name, category } = req.body;

        if (!name || !category) {
            return res.status(400).json({ message: "Name and category are required" });
        }

        const subcategory = new Subcategory({
            name: name.trim(),
            category,
            user: req.user.id,
        });

        await subcategory.save();

        // Push subcategory ID into the Category model's subcategories array
        await Category.findByIdAndUpdate(category, {
            $push: { subcategories: subcategory._id },
        });

        res.status(201).json(subcategory);
    } catch (error) {
        console.error("❌ Error creating subcategory:", error);
        res.status(500).json({ message: "Error creating subcategory", error: error.message });
    }
};

// ✅ Get All Subcategories (optionally by category)
exports.getSubcategories = async (req, res) => {
    try {
        const { categoryId } = req.query;

        const filter = {
            user: req.user.id,
            ...(categoryId && { category: categoryId }),
        };

        const subcategories = await Subcategory.find(filter)
            .populate("category", "name");

        res.json(subcategories);
    } catch (error) {
        res.status(500).json({ message: "Error fetching subcategories", error: error.message });
    }
};

// ✅ Update Subcategory
exports.updateSubcategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, category } = req.body;

        if (!name || !category) {
            return res.status(400).json({ message: "Name and category are required" });
        }

        const subcategory = await Subcategory.findOneAndUpdate(
            { _id: id, user: req.user.id },
            { name: name.trim(), category },
            { new: true }
        );

        if (!subcategory) {
            return res.status(404).json({ message: "Subcategory not found or not authorized" });
        }

        res.json(subcategory);
    } catch (error) {
        res.status(500).json({ message: "Error updating subcategory", error: error.message });
    }
};

// ✅ Delete Subcategory
exports.deleteSubcategory = async (req, res) => {
    try {
        const { id } = req.params;

        const subcategory = await Subcategory.findOneAndDelete({
            _id: id,
            user: req.user.id,
        });

        if (!subcategory) {
            return res.status(404).json({ message: "Subcategory not found or not authorized" });
        }

        // Optional: remove subcategory ID from category.subcategories
        await Category.findByIdAndUpdate(subcategory.category, {
            $pull: { subcategories: subcategory._id },
        });

        res.json({ message: "Subcategory deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting subcategory", error: error.message });
    }
};
