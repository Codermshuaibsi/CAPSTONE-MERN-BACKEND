const Category = require("../models/Category");
const Product = require("../models/Product");

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.status(200).json(categories);
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new category
// @route   POST /api/categories
// @access  Admin
const createCategory = async (req, res, next) => {
    try {
        const { name, description, image } = req.body;

        if (!name) {
            res.status(400);
            throw new Error("Category name is required");
        }

        const exists = await Category.findOne({ name });
        if (exists) {
            res.status(400);
            throw new Error("Category already exists");
        }

        const category = await Category.create({ name, description, image });
        res.status(201).json(category);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a category
// @route   PUT /api/categories/:id
// @access  Admin
const updateCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            res.status(404);
            throw new Error("Category not found");
        }

        const { name, description, image } = req.body;

        // Update only the fields that were sent
        if (name !== undefined) category.name = name;
        if (description !== undefined) category.description = description;
        if (image !== undefined) category.image = image;

        const updatedCategory = await category.save();
        res.status(200).json(updatedCategory);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a category
// @route   DELETE /api/categories/:id
// @access  Admin
const deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            res.status(404);
            throw new Error("Category not found");
        }

        // Do not delete a category that still has products
        const productCount = await Product.countDocuments({
            category: category._id,
        });
        if (productCount > 0) {
            res.status(400);
            throw new Error("Cannot delete a category that has products");
        }

        await category.deleteOne();
        res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
};