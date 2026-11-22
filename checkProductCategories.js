
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

// Register Category model first
const Category = require("./models/Category");

// Then register Product model
const Product = require("./models/Product");

async function checkCategories() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        // Fetch all products
        const products = await Product.find({});

        // Fetch all categories
        const categories = await Category.find({});

        console.log("\n========== CATEGORY LIST ==========");

        categories.forEach(category => {
            console.log(
                "Category:",
                category.name,
                "| ID:",
                String(category._id)
            );
        });

        console.log("\n========== PRODUCT REPORT ==========");

        const categoryCounts = {};

        for (const product of products) {
            const categoryId = String(
                product.category?._id || product.category || "NO CATEGORY"
            );

            const category = categories.find(
                item => String(item._id) === categoryId
            );

            const categoryName = category
                ? category.name
                : "CATEGORY NOT FOUND";

            const key = `${categoryName} | ${categoryId}`;

            categoryCounts[key] = (categoryCounts[key] || 0) + 1;
        }

        Object.entries(categoryCounts).forEach(([name, count]) => {
            console.log(`${name} : ${count} products`);
        });

        console.log("\n========== FINAL REPORT ==========");
        console.log("Total Products:", products.length);
        console.log("Total Categories:", categories.length);

    } catch (error) {
        console.log("ERROR:", error.message);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("\nMongoDB Disconnected!");
        }
    }
}

checkCategories();
