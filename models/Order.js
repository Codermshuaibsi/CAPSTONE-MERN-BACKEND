const mongoose = require("mongoose");

// Order ka schema (har order ka structure)
const orderSchema = new mongoose.Schema(
    {
        // Order kisne kiya (ObjectId reference)
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        // Order ke andar products ki list
        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true,
                },
                // Order ke time ka naam, price aur image yahan save karte hain,
                // taaki baad mein product badle to purana order na badle
                name: { type: String, required: true },
                image: { type: String, default: "" },
                price: { type: Number, required: true },
                quantity: { type: Number, required: true, min: 1 },
            },
        ],
        // Shipping address
        shippingAddress: {
            fullName: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            pincode: { type: String, required: true },
        },
        // Payment ka tareeka
        paymentMethod: {
            type: String,
            enum: ["COD", "Online (Demo)"],
            default: "COD",
        },
        isPaid: {
            type: Boolean,
            default: false,
        },
        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },

        status: {
            type: String,
            enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
            default: "Pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);