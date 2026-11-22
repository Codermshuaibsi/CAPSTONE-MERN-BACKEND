
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const Category = require("./models/Category");

dotenv.config();

// Old generated names from the previous script
const oldVariants = [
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

// 20 unique products in each category
const products = {
    "Beauty": [
        "Vitamin C Face Serum", "Aloe Vera Face Wash",
        "SPF 50 Sunscreen", "Matte Red Lipstick",
        "Hydrating Face Cream", "Rose Water Toner",
        "Niacinamide Serum", "Makeup Foundation",
        "Waterproof Mascara", "Kajal Eyeliner",
        "Cleansing Balm", "Lip Gloss",
        "Sheet Face Mask", "Body Lotion",
        "Hair Shampoo", "Hair Conditioner",
        "Makeup Brush Set", "Compact Powder",
        "Under Eye Cream", "Face Scrub"
    ],

    "Jewellery": [
        "Gold Plated Earrings", "Pearl Necklace",
        "Diamond Style Ring", "Silver Bracelet",
        "Traditional Jhumkas", "Rose Gold Pendant",
        "Kundan Necklace", "Crystal Earrings",
        "Charm Bracelet", "Oxidised Silver Ring",
        "Layered Necklace", "Pearl Stud Earrings",
        "Gold Bangles", "Heart Pendant",
        "American Diamond Set", "Fashion Anklet",
        "Statement Necklace", "Floral Earrings",
        "Adjustable Ring", "Traditional Maang Tikka"
    ],

    "Men Clothing": [
        "Cotton Casual Shirt", "Slim Fit Blue Jeans",
        "Round Neck T Shirt", "Formal White Shirt",
        "Denim Jacket", "Cargo Trousers",
        "Polo T Shirt", "Black Formal Pants",
        "Printed Hoodie", "Casual Shorts",
        "Checked Shirt", "Winter Sweater",
        "Sports Track Pants", "Linen Shirt",
        "Leather Style Jacket", "Classic Kurta",
        "Sleeveless Vest", "Cotton Pyjama",
        "Zip Up Sweatshirt", "Formal Blazer"
    ],

    "Women Clothing": [
        "Floral Summer Dress", "Cotton Kurti",
        "Designer Saree", "Anarkali Suit",
        "Casual Crop Top", "Wide Leg Jeans",
        "Printed Palazzo", "Party Wear Gown",
        "Straight Fit Trousers", "Silk Blouse",
        "Denim Jacket", "Cotton Leggings",
        "Chiffon Dupatta", "Ethnic Lehenga",
        "Maxi Dress", "Casual Co Ord Set",
        "Formal Women Shirt", "Pleated Skirt",
        "Winter Cardigan", "Traditional Salwar Suit"
    ],

    "Kids Clothing": [
        "Kids Cotton T Shirt", "Baby Romper",
        "Kids Denim Jeans", "Girls Party Frock",
        "Boys Casual Shirt", "Kids Hoodie",
        "Baby Sleepsuit", "Kids Summer Shorts",
        "Girls Floral Dress", "Boys Track Pants",
        "Kids Winter Jacket", "Baby Cotton Set",
        "Kids Printed Pajamas", "Girls Leggings",
        "Boys Kurta Set", "Kids Sweater",
        "Baby Bib Set", "Kids Raincoat",
        "Girls Party Top", "Boys Formal Suit"
    ],

    "Mobiles": [
        "Samsung Galaxy Smartphone", "Apple iPhone",
        "OnePlus Nord Smartphone", "Google Pixel Phone",
        "Redmi Note Smartphone", "Realme Smartphone",
        "Motorola Edge Phone", "Vivo Camera Phone",
        "Oppo Reno Smartphone", "Nothing Phone",
        "Samsung Galaxy A Series", "iPhone Pro Model",
        "OnePlus Flagship Phone", "Poco Performance Phone",
        "Infinix Smartphone", "iQOO Gaming Phone",
        "Nokia Android Phone", "Tecno Camon Phone",
        "Wireless Charging Phone", "Foldable Smartphone"
    ],

    "Laptops": [
        "Apple MacBook Air", "Apple MacBook Pro",
        "HP Pavilion Laptop", "Dell Inspiron Laptop",
        "Lenovo IdeaPad Laptop", "ASUS VivoBook Laptop",
        "Acer Aspire Laptop", "HP Envy Laptop",
        "Dell XPS Laptop", "Lenovo ThinkPad",
        "ASUS ROG Gaming Laptop", "Acer Nitro Laptop",
        "MSI Gaming Laptop", "Microsoft Surface Laptop",
        "Samsung Galaxy Book", "HP Victus Laptop",
        "Lenovo Yoga Laptop", "ASUS ZenBook",
        "Dell Latitude Laptop", "Acer Swift Laptop"
    ],

    "Headphones": [
        "Sony Wireless Headphones", "JBL Bluetooth Headphones",
        "Boat Rockerz Headphones", "Noise Wireless Earbuds",
        "Apple AirPods Style Earbuds", "Samsung Galaxy Buds",
        "Over Ear Studio Headphones", "Wired Gaming Headset",
        "Noise Cancelling Headphones", "Sports Bluetooth Earphones",
        "JBL Tune Headphones", "Boat Airdopes",
        "OnePlus Wireless Buds", "Realme Buds",
        "Type C Wired Earphones", "Gaming RGB Headset",
        "Foldable Travel Headphones", "Neckband Earphones",
        "Premium Stereo Headphones", "Kids Safe Headphones"
    ],

    "Cameras": [
        "Canon DSLR Camera", "Nikon Digital Camera",
        "Sony Mirrorless Camera", "Fujifilm Instant Camera",
        "GoPro Action Camera", "Canon EOS Camera",
        "Sony Vlogging Camera", "Nikon Zoom Camera",
        "Polaroid Instant Camera", "Compact Digital Camera",
        "Wildlife Photography Camera", "Travel Photography Camera",
        "4K Video Camera", "Studio Camera Lens",
        "Portrait Camera Lens", "Camera Tripod",
        "Camera Flash Light", "Action Camera Kit",
        "Webcam HD Camera", "Security Camera"
    ],

    "Kitchen Appliances": [
        "Philips Mixer Grinder", "Electric Kettle",
        "Digital Air Fryer", "Microwave Oven",
        "Automatic Coffee Maker", "Pop Up Toaster",
        "Hand Blender", "Food Processor",
        "Induction Cooktop", "Rice Cooker",
        "Sandwich Maker", "Electric Juicer",
        "OTG Oven", "Dishwasher",
        "Water Purifier", "Electric Chopper",
        "Stand Mixer", "Portable Mini Blender",
        "Electric Pressure Cooker", "Vacuum Sealer"
    ],

    "Watches": [
        "Classic Analog Watch", "Digital Sports Watch",
        "Rose Gold Wristwatch", "Black Dial Watch",
        "Silver Chain Watch", "Leather Strap Watch",
        "Minimalist Fashion Watch", "Smart Fitness Watch",
        "Chronograph Watch", "Gold Tone Watch",
        "Stainless Steel Watch", "Square Dial Watch",
        "Mesh Strap Watch", "Automatic Mechanical Watch",
        "Kids Digital Watch", "Women's Bracelet Watch",
        "Men's Formal Watch", "Water Resistant Watch",
        "Luxury Style Watch", "Silicone Strap Watch"
    ],

    "Footwear": [
        "White Casual Sneakers", "Black Running Shoes",
        "Leather Formal Shoes", "Women's Ballet Flats",
        "Sports Training Shoes", "Canvas Shoes",
        "Classic Loafers", "Ankle Boots",
        "Casual Flip Flops", "Women's High Heels",
        "Men's Sandals", "Walking Shoes",
        "Basketball Shoes", "Slip On Sneakers",
        "Kids School Shoes", "Hiking Shoes",
        "Platform Sandals", "Oxford Formal Shoes",
        "Fashion Slides", "Winter Boots"
    ],

    "Bags": [
        "Leather Office Backpack", "Women's Tote Bag",
        "Travel Duffel Bag", "Laptop Messenger Bag",
        "Mini Sling Bag", "Classic Handbag",
        "School Backpack", "Gym Sports Bag",
        "Crossbody Shoulder Bag", "Leather Wallet",
        "Weekend Travel Bag", "Canvas Shopping Bag",
        "Laptop Sleeve Bag", "Ladies Clutch Bag",
        "Camera Carry Bag", "Rolling Suitcase",
        "Drawstring Backpack", "Quilted Shoulder Bag",
        "Makeup Travel Pouch", "Hiking Backpack"
    ],

    "Toys": [
        "Teddy Bear Soft Toy", "Building Blocks Set",
        "Remote Control Car", "Doll House Playset",
        "Wooden Puzzle Board", "Musical Toy Keyboard",
        "Toy Train Set", "Educational Abacus",
        "Plush Bunny Toy", "Mini Kitchen Playset",
        "Action Figure Set", "Toy Dinosaur",
        "Stacking Rings", "Baby Rattle Set",
        "Colorful Play Dough", "Kids Art Kit",
        "Flying Disc Toy", "Toy Robot",
        "Board Game Set", "Wooden Shape Sorter"
    ],

    "Gaming": [
        "Wireless Gaming Controller", "RGB Gaming Keyboard",
        "Gaming Mouse", "Gaming Mouse Pad",
        "PlayStation Style Console", "Xbox Style Controller",
        "Gaming Headset", "Gaming Chair",
        "Gaming Monitor", "VR Gaming Headset",
        "Mechanical Keyboard", "Portable Gaming Console",
        "Racing Wheel Controller", "Gaming Desk",
        "Controller Charging Dock", "Streaming Microphone",
        "Gaming Capture Card", "RGB Gaming Speakers",
        "Console Storage Stand", "Gaming Laptop Stand"
    ],

    "Furniture": [
        "Modern Three Seater Sofa", "Wooden Dining Table",
        "Ergonomic Office Chair", "Queen Size Bed",
        "Wooden Bookshelf", "Modern TV Unit",
        "Coffee Center Table", "Bedside Table",
        "Study Desk", "Recliner Chair",
        "Wardrobe Cabinet", "Shoe Rack",
        "Dining Chair Set", "Storage Cabinet",
        "Modern Wall Shelf", "Accent Lounge Chair",
        "Wooden Dressing Table", "Outdoor Patio Chair",
        "Kitchen Storage Rack", "Modern Side Table"
    ],

    "Grocery": [
        "Basmati Rice 5kg", "Whole Wheat Flour",
        "Organic Toor Dal", "Brown Sugar Pack",
        "Sunflower Cooking Oil", "Green Tea Pack",
        "Breakfast Oats", "Mixed Dry Fruits",
        "Peanut Butter Jar", "Organic Honey",
        "Corn Flakes Pack", "Masala Spice Box",
        "Pasta Family Pack", "Tomato Ketchup",
        "Chickpeas Pack", "Moong Dal Pack",
        "Premium Coffee Powder", "Multigrain Biscuits",
        "Cashew Nuts Pack", "Organic Jaggery"
    ],

    "Pet Supplies": [
        "Dog Food Premium Pack", "Cat Food Dry Pack",
        "Pet Feeding Bowl", "Dog Chew Toy",
        "Cat Scratching Post", "Pet Grooming Brush",
        "Dog Collar Belt", "Cat Litter Tray",
        "Pet Carrying Bag", "Dog Training Leash",
        "Pet Shampoo", "Cat Feather Toy",
        "Dog Sleeping Bed", "Pet Water Fountain",
        "Bird Food Pack", "Aquarium Filter",
        "Pet Nail Clipper", "Dog Rubber Ball",
        "Cat Comfort Bed", "Pet Travel Bottle"
    ],

    "Fitness": [
        "Adjustable Dumbbell Set", "Yoga Exercise Mat",
        "Resistance Bands Set", "Skipping Rope",
        "Kettlebell Weight", "Push Up Bars",
        "Foam Roller", "Exercise Stability Ball",
        "Pull Up Bar", "Gym Gloves",
        "Ankle Weights", "Ab Roller Wheel",
        "Fitness Step Platform", "Weight Lifting Belt",
        "Yoga Block Set", "Wrist Support Wrap",
        "Treadmill Machine", "Exercise Bike",
        "Medicine Ball", "Gym Water Bottle"
    ],

    "Stationery": [
        "Premium Notebook Set", "Blue Ball Pen Pack",
        "Color Pencil Set", "Acrylic Paint Set",
        "Sketchbook A4", "Sticky Notes Pack",
        "Geometry Box", "Highlighter Set",
        "Gel Pen Collection", "Desk Organizer",
        "Watercolor Brush Set", "Marker Pen Pack",
        "Scientific Calculator", "File Folder Set",
        "Drawing Paper Pack", "Correction Tape",
        "Stapler Machine", "Wooden Pencil Set",
        "Whiteboard Marker Set", "Art Craft Scissors"
    ]
};

const categoryPrices = {
    "Beauty": 499,
    "Jewellery": 799,
    "Men Clothing": 899,
    "Women Clothing": 999,
    "Kids Clothing": 499,
    "Mobiles": 9999,
    "Laptops": 29999,
    "Headphones": 999,
    "Cameras": 8999,
    "Kitchen Appliances": 1499,
    "Watches": 1299,
    "Footwear": 999,
    "Bags": 799,
    "Toys": 399,
    "Gaming": 1999,
    "Furniture": 2999,
    "Grocery": 99,
    "Pet Supplies": 299,
    "Fitness": 599,
    "Stationery": 99
};

// Product-specific image search URLs.
// Each product gets its own search term and URL.
const getProductImage = (productName, categoryName) => {
    const searchTerm = encodeURIComponent(
        `${productName} ${categoryName} product`
    );

    return `https://loremflickr.com/600/600/${searchTerm}`;
};

const addMoreProducts = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected!");

        let added = 0;
        let updated = 0;
        let missing = 0;

        for (const [categoryName, productNames] of Object.entries(products)) {

            const category = await Category.findOne({
                name: categoryName
            });

            if (!category) {
                console.log("Category not found:", categoryName);
                missing++;
                continue;
            }

            console.log("\nProcessing:", categoryName);

            for (let i = 0; i < productNames.length; i++) {

                const productName = productNames[i];

                // Find the old generic product first.
                const oldName = `${categoryName} ${oldVariants[i]}`;

                let existing = await Product.findOne({
                    name: oldName,
                    category: category._id
                });

                // If already renamed during an earlier run, find it by new name.
                if (!existing) {
                    existing = await Product.findOne({
                        name: productName,
                        category: category._id
                    });
                }

                const imageUrl = getProductImage(
                    productName,
                    categoryName
                );

                const productData = {
                    name: productName,
                    description:
                        `${productName} from our ${categoryName} collection. Explore quality, style and great value.`,
                    price: categoryPrices[categoryName] + (i * 100),
                    category: category._id,
                    image: imageUrl,
                    images: [imageUrl]
                };

                if (existing) {
                    // Update existing record instead of creating a duplicate.
                    Object.assign(existing, productData);
                    await existing.save();

                    updated++;
                    console.log("Updated:", productName);

                } else {
                    // Create only if this product does not already exist.
                    await Product.create({
                        ...productData,
                        stock: 10 + i,
                        rating: 0,
                        numReviews: 0
                    });

                    added++;
                    console.log("Added:", productName);
                }
            }
        }

        console.log("\n========== FINAL REPORT ==========");
        console.log("New products added:", added);
        console.log("Existing products updated:", updated);
        console.log("Missing categories:", missing);
        console.log("Total products:", await Product.countDocuments());
        console.log("==================================");

    } catch (error) {
        console.error("ERROR:", error.message);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
};

addMoreProducts();
