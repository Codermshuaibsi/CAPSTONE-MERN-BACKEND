const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { normalizeImageUrls } = require("../utils/normalizeImageUrls");

// Helper: get the cart of a user with full product details
const getPopulatedCart = async (userId) => {
    return await Cart.findOne({ user: userId }).populate(
        "items.product",
        "name price image stock"
    );
};

// @desc    Get the logged in user's cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
    try {
        let cart = await getPopulatedCart(req.user._id);

        // If the user has no cart yet, return an empty one
        if (!cart) {
            return res.status(200).json({ items: [] });
        }

        res.status(200).json(normalizeImageUrls(req, cart));
    } catch (error) {
        next(error);
    }
};

// @desc    Add a product to the cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;
        const qty = Number(quantity) || 1;

        if (!productId) {
            res.status(400);
            throw new Error("Product id is required");
        }

        if (qty < 1) {
            res.status(400);
            throw new Error("Quantity must be at least 1");
        }

        const product = await Product.findById(productId);
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        // Find the user's cart or create a new one
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        const newQuantity = existingItem ? existingItem.quantity + qty : qty;

        // Do not allow more than the available stock
        if (newQuantity > product.stock) {
            res.status(400);
            throw new Error("Only " + product.stock + " items available in stock");
        }

        if (existingItem) {
            existingItem.quantity = newQuantity;
        } else {
            cart.items.push({ product: productId, quantity: qty });
        }

        await cart.save();

        const updatedCart = await getPopulatedCart(req.user._id);
        res.status(200).json(normalizeImageUrls(req, updatedCart));
    } catch (error) {
        next(error);
    }
};

// @desc    Update the quantity of a product in the cart
// @route   PUT /api/cart/:productId
// @access  Private
const updateCartItem = async (req, res, next) => {
    try {
        const qty = Number(req.body.quantity);

        if (!qty || qty < 1) {
            res.status(400);
            throw new Error("Quantity must be at least 1");
        }

        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            res.status(404);
            throw new Error("Cart not found");
        }

        const item = cart.items.find(
            (i) => i.product.toString() === req.params.productId
        );
        if (!item) {
            res.status(404);
            throw new Error("Product not found in cart");
        }

        const product = await Product.findById(req.params.productId);
        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        if (qty > product.stock) {
            res.status(400);
            throw new Error("Only " + product.stock + " items available in stock");
        }

        item.quantity = qty;
        await cart.save();

        const updatedCart = await getPopulatedCart(req.user._id);
        res.status(200).json(normalizeImageUrls(req, updatedCart));
    } catch (error) {
        next(error);
    }
};

// @desc    Remove a product from the cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            res.status(404);
            throw new Error("Cart not found");
        }

        cart.items = cart.items.filter(
            (i) => i.product.toString() !== req.params.productId
        );
        await cart.save();

        const updatedCart = await getPopulatedCart(req.user._id);
        res.status(200).json(normalizeImageUrls(req, updatedCart));
    } catch (error) {
        next(error);
    }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };