const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");
const Category = require("../models/Category");
const Product = require("../models/Product");
const Cart = require("../models/Cart");
const Wishlist = require("../models/Wishlist");
const data = require("./productData");

dotenv.config();

// Same file name rule is used by downloadImages.js
const slug = (name) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        await Product.deleteMany();
        await Category.deleteMany();
        await Cart.deleteMany();
        await Wishlist.deleteMany();
        await User.deleteOne({ email: "admin@letsecom.com" });

        await User.create({
            name: "Admin",
            email: "admin@letsecom.com",
            phone: "8979302837",
            password: "admin123",
            role: "admin",
        });
        console.log("Admin user created");

        let productCount = 0;
        for (const group of data) {
            const category = await Category.create({
                name: group.category,
                description: group.description,
            });

            const products = group.items.map(([name, price], index) => ({
                name,
                description:
                    name + " from our " + group.category + " collection. Good quality at a fair price.",
                price,
                image: "http://localhost:5000/images/" + slug(name) + ".jpg",
                category: category._id,
                stock: rand(10, 100),
                isFeatured: index < 2,
                sold: rand(20, 300),
            }));

            await Product.insertMany(products);
            productCount += products.length;
        }

        console.log(data.length + " categories created");
        console.log(productCount + " products created");
        console.log("Seeding finished");
        process.exit(0);
    } catch (error) {
        console.log("Seeding failed: " + error.message);
        process.exit(1);
    }
};

seedDatabase();