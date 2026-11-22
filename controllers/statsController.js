const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

// @desc    Get dashboard statistics
// @route   GET /api/stats
// @access  Admin
const getStats = async (req, res, next) => {
    try {
        const totalProducts = await Product.countDocuments();
        const totalCustomers = await User.countDocuments({ role: "user" });
        const totalOrders = await Order.countDocuments();

        // Total sales = sum of all orders that are not cancelled
        const salesResult = await Order.aggregate([
            { $match: { status: { $ne: "Cancelled" } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } },
        ]);
        const totalSales = salesResult.length > 0 ? salesResult[0].total : 0;

        res.status(200).json({
            totalProducts,
            totalCustomers,
            totalOrders,
            totalSales,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getStats };