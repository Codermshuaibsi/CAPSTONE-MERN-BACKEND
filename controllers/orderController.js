const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const {
    normalizeImageUrl,
    normalizeImageUrls,
} = require("../utils/normalizeImageUrls");

// @desc    Place a new order from the logged in user's cart
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res, next) => {
    try {
        const { shippingAddress, paymentMethod } = req.body;

        // Validate shipping address
        const requiredFields = [
            "fullName",
            "phone",
            "address",
            "city",
            "state",
            "pincode",
        ];
        if (!shippingAddress) {
            res.status(400);
            throw new Error("Shipping address is required");
        }
        for (const field of requiredFields) {
            if (!shippingAddress[field]) {
                res.status(400);
                throw new Error("Shipping address field missing: " + field);
            }
        }

        // Validate payment method
        const method = paymentMethod || "COD";
        if (!["COD", "Online (Demo)"].includes(method)) {
            res.status(400);
            throw new Error("Invalid payment method");
        }

        // Get the user's cart
        const cart = await Cart.findOne({ user: req.user._id }).populate(
            "items.product"
        );
        if (!cart || cart.items.length === 0) {
            res.status(400);
            throw new Error("Your cart is empty");
        }

        // Build order items and check stock
        const orderItems = [];
        let totalAmount = 0;

        for (const item of cart.items) {
            const product = item.product;

            if (!product) {
                res.status(400);
                throw new Error("A product in your cart no longer exists");
            }

            if (item.quantity > product.stock) {
                res.status(400);
                throw new Error(
                    "Not enough stock for " + product.name + ". Available: " + product.stock
                );
            }

            orderItems.push({
                product: product._id,
                name: product.name,
                image: normalizeImageUrl(req, product.image),
                price: product.price,
                quantity: item.quantity,
            });

            totalAmount += product.price * item.quantity;
        }

        // Create the order. The online payment is only a demo, no real money is used.
        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            shippingAddress,
            paymentMethod: method,
            isPaid: method === "Online (Demo)",
            totalAmount,
        });

        // Reduce stock and increase sold count for each product
        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: -item.quantity, sold: item.quantity },
            });
        }

        // Empty the cart after the order is placed
        cart.items = [];
        await cart.save();

        res.status(201).json(normalizeImageUrls(req, order));
    } catch (error) {
        next(error);
    }
};

// @desc    Get the logged in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({
            createdAt: -1,
        });
        res.status(200).json(normalizeImageUrls(req, orders));
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Admin
const getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email phone")
            .sort({ createdAt: -1 });
        res.status(200).json(normalizeImageUrls(req, orders));
    } catch (error) {
        next(error);
    }
};

// @desc    Update the status of an order
// @route   PUT /api/orders/:id
// @access  Admin
const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
        ];

        if (!validStatuses.includes(status)) {
            res.status(400);
            throw new Error("Invalid order status");
        }

        const order = await Order.findById(req.params.id);
        if (!order) {
            res.status(404);
            throw new Error("Order not found");
        }

        order.status = status;

        // Cash on delivery orders are marked paid when delivered
        if (status === "Delivered") {
            order.isPaid = true;
        }

        const updatedOrder = await order.save();
        res.status(200).json(normalizeImageUrls(req, updatedOrder));
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
};