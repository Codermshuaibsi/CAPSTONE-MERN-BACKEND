
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const Category = require("./models/Category");

dotenv.config();

const productVariants = [
    "Classic Edition",
    "Premium Edition",
    "Everyday Essential",
    "Modern Collection",
    "Luxury Edition",
    "Compact Design",
    "Professional Series",
    "Travel Edition",
    "Smart Choice",
    "Deluxe Collection",
    "Advanced Series",
    "Signature Edition",
    "Comfort Series",
    "Elegant Design",
    "Value Pack",
    "Limited Edition",
    "Daily Use Pack",
    "Special Edition",
    "Ultimate Collection",
    "Best Seller"
];

const categoryDetails = {
    "Beauty": { keyword: "beauty,skincare", price: 499 },
    "Jewellery": { keyword: "jewellery,accessories", price: 799 },
    "Men Clothing": { keyword: "mens,fashion,clothing", price: 899 },
    "Women Clothing": { keyword: "womens,fashion,clothing", price: 999 },
    "Kids Clothing": { keyword: "kids,clothing", price: 499 },
    "Mobiles": { keyword: "smartphone,mobile", price: 9999 },
    "Laptops": { keyword: "laptop,computer", price: 29999 },
    "Headphones": { keyword: "headphones,audio", price: 999 },
    "Cameras": { keyword: "camera,photography", price: 8999 },
    "Kitchen Appliances": { keyword: "kitchen,appliance", price: 1499 },
    "Watches": { keyword: "wristwatch,watch", price: 1299 },
    "Footwear": { keyword: "shoes,sneakers", price: 999 },
    "Bags": { keyword: "handbag,backpack", price: 799 },
    "Toys": { keyword: "toys,playthings", price: 399 },
    "Gaming": { keyword: "gaming,controller", price: 1999 },
    "Furniture": { keyword: "furniture,interior", price: 2999 },
    "Grocery": { keyword: "grocery,food", price: 99 },
    "Pet Supplies": { keyword: "pet,dog,cat", price: 299 },
    "Fitness": { keyword: "fitness,gym,equipment", price: 599 },
    "Stationery": { keyword: "stationery,notebook", price: 99 }
};

const addNewCategoryProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        let added = 0;
        let skipped = 0;

        for (const [categoryName, details] of Object.entries(categoryDetails)) {

            const category = await Category.findOne({
                name: categoryName
            });

            if (!category) {
                console.log("Category not found:", categoryName);
                continue;
            }

            console.log("\nAdding products to:", categoryName);

            for (let i = 0; i < 20; i++) {

                const productName =
                    categoryName + " " + productVariants[i];

                const existing = await Product.findOne({
                    name: productName
                });

                if (existing) {
                    skipped++;
                    continue;
                }

                const product = {
                    name: productName,

                    description:
                        "Discover our " + productName +
                        ". Quality product with excellent value.",

                    price: details.price + (i * 100),

                    image:
                        "https://loremflickr.com/600/600/" +
                        details.keyword +
                        "?lock=" +
                        (Object.keys(categoryDetails).indexOf(categoryName) * 100 + i + 1),

                    category: category._id,

                    stock: 10 + i,

                    isFeatured: i < 2
                };

                await Product.create(product);

                added++;

                console.log("Added:", productName);
            }
        }

        console.log("\n================================");
        console.log("NEW PRODUCTS ADDED:", added);
        console.log("DUPLICATES SKIPPED:", skipped);
        console.log(
            "TOTAL PRODUCTS IN DATABASE:",
            await Product.countDocuments()
        );
        console.log("PRODUCT ADDITION COMPLETED!");
        console.log("================================");

    } catch (error) {
        console.log("ERROR:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

addNewCategoryProducts();
