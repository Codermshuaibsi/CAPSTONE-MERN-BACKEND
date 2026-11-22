
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Category = require("./models/Category");

dotenv.config();

const categories = [
    { name: "Beauty", description: "Beauty and skincare products", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
    { name: "Jewellery", description: "Fashion jewellery and accessories", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500" },
    { name: "Men Clothing", description: "Clothing for men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500" },
    { name: "Women Clothing", description: "Clothing for women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },
    { name: "Kids Clothing", description: "Clothing for kids", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500" },
    { name: "Mobiles", description: "Smartphones and mobile accessories", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { name: "Laptops", description: "Laptops and computer devices", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
    { name: "Headphones", description: "Wireless and wired headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { name: "Cameras", description: "Digital cameras and photography equipment", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
    { name: "Kitchen Appliances", description: "Modern kitchen appliances", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500" },
    { name: "Watches", description: "Men's and women's watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { name: "Footwear", description: "Shoes, sandals and sneakers", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { name: "Bags", description: "Handbags, backpacks and travel bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { name: "Toys", description: "Toys and games for children", image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500" },
    { name: "Gaming", description: "Gaming accessories and equipment", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500" },
    { name: "Furniture", description: "Modern home furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500" },
    { name: "Grocery", description: "Daily grocery essentials", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500" },
    { name: "Pet Supplies", description: "Products for pets", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500" },
    { name: "Fitness", description: "Fitness and workout equipment", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500" },
    { name: "Stationery", description: "Office and school stationery", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500" }
];

const addCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected!");

        let added = 0;
        let skipped = 0;

        for (const category of categories) {
            const existing = await Category.findOne({
                name: category.name
            });

            if (existing) {
                skipped++;
                continue;
            }

            await Category.create(category);
            added++;
            console.log("Added:", category.name);
        }

        console.log("-------------------------");
        console.log("New categories added:", added);
        console.log("Already existing:", skipped);
        console.log("Total categories:", await Category.countDocuments());

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

addCategories();
