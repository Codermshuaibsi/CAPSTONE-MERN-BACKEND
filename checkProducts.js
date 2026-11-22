
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

async function checkProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const total = await Product.countDocuments();

        const withImages = await Product.countDocuments({
            image: { $exists: true, $nin: ["", null] }
        });

        const withoutImages = total - withImages;

        console.log("\n========== PRODUCT REPORT ==========");
        console.log("TOTAL PRODUCTS:", total);
        console.log("PRODUCTS WITH IMAGE URL:", withImages);
        console.log("PRODUCTS WITHOUT IMAGE:", withoutImages);
        console.log("====================================\n");

    } catch (error) {
        console.log("ERROR:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

checkProducts();
