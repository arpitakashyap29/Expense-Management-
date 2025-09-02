const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    subcategories: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subcategory", // Make sure this matches your subcategory model name
        },
    ],
});

module.exports = mongoose.model("Category", categorySchema);
