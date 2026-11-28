const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const statsRoutes = require("./routes/statsRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Load settings from the .env file
dotenv.config();

const app = express();

app.set("trust proxy", 1);

// Middlewares
app.use(cors());
app.use(express.json());

// Serve product images from backend/public/images
app.use("/images", express.static(path.join(__dirname, "public", "images")));

// If a photo file is missing, show a clean placeholder instead of a broken image
app.get("/images/:file", (req, res) => {
    const title = req.params.file
        .replace(/\.[a-z]+$/i, "")
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    res.type("image/svg+xml").send(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">' +
        '<rect width="400" height="400" fill="#1e3a8a"/>' +
        '<rect x="20" y="170" width="360" height="60" rx="30" fill="#d4a017"/>' +
        '<text x="200" y="208" font-size="22" font-family="Arial" font-weight="bold" fill="#172554" text-anchor="middle">' +
        title.replace(/&/g, "&amp;") +
        "</text></svg>"
    );
});

// Test route
app.get("/", (req, res) => {
    res.send("SHOPSPHERE backend is running");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/stats", statsRoutes);

// Error handling (these must come after all routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB, then start the server
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => {
            console.log("Server running on port " + PORT);
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed: " + error.message);
    });