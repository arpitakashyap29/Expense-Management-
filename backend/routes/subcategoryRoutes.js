const express = require("express");
const router = express.Router();
const {
    createSubcategory,
    getSubcategories,
    updateSubcategory,
    deleteSubcategory,
} = require("../controllers/subcategoryController");

// POST /api/subcategories
router.post("/", createSubcategory);

// GET /api/subcategories?categoryId=xxx
router.get("/", getSubcategories);

// PUT /api/subcategories/:id
router.put("/:id", updateSubcategory);

// DELETE /api/subcategories/:id
router.delete("/:id", deleteSubcategory);

module.exports = router;
