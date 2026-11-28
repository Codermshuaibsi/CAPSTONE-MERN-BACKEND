const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");
const { normalizeImageUrls } = require("../utils/normalizeImageUrls");

// Helper: get the wishlist of a user with full product details
const getPopulatedWishlist = async (userId) => {
    return await Wishlist.findOne({ user: userId }).populate(
        "products",
        "name price image stock"
    );
};

// @desc    Get the logged in user's wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res, next) => {
    try {
        const wishlist = await getPopulatedWishlist(req.user._id);

        // If the user has no wishlist yet, return an empty one
        if (!wishlist) {
            return res.status(200).json({ products: [] });
        }

        res.status(200).json(normalizeImageUrls(req, wishlist));
    } catch (error) {
        next(error);
    }
};

// @desc    Add a product to the wishlist
// @route   POST /api/wishlist
// @access  Private
const addToWishlist = async (req, res, next) => {
    try {
        const { productId } = req.body;

        if (!productId) {
            res.status(400);
            throw new Error("Product id is required");
        }

        const product = await Product.findById(productId);
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        // Find the user's wishlist or create a new one
        let wishlist = await Wishlist.findOne({ user: req.user._id });
        if (!wishlist) {
            wishlist = new Wishlist({ user: req.user._id, products: [] });
        }

        // Do not add the same product twice
        const alreadyAdded = wishlist.products.some(
            (id) => id.toString() === productId
        );
        if (alreadyAdded) {
            res.status(400);
            throw new Error("Product is already in your wishlist");
        }

        wishlist.products.push(productId);
        await wishlist.save();

        const updatedWishlist = await getPopulatedWishlist(req.user._id);
        res.status(200).json(normalizeImageUrls(req, updatedWishlist));
    } catch (error) {
        next(error);
    }
};

// @desc    Remove a product from the wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
const removeFromWishlist = async (req, res, next) => {
    try {
        const wishlist = await Wishlist.findOne({ user: req.user._id });
        if (!wishlist) {
            res.status(404);
            throw new Error("Wishlist not found");
        }

        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== req.params.productId
        );
        await wishlist.save();

        const updatedWishlist = await getPopulatedWishlist(req.user._id);
        res.status(200).json(normalizeImageUrls(req, updatedWishlist));
    } catch (error) {
        next(error);
    }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };