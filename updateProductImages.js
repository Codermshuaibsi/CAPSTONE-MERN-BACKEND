
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

// 20 image references in each collection
const imageCollections = {
    fashion: [
        "photo-1521572163474-6864f9cf17ab",
        "photo-1529139574466-a303027c1d8b",
        "photo-1542291026-7eec264c27ff",
        "photo-1541099649105-f69ad21f3246",
        "photo-1551028719-00167b16eac5",
        "photo-1596755094514-f87e34085b2c",
        "photo-1483985988355-763728e1935b",
        "photo-1490481651871-ab68de25d43d",
        "photo-1434389677669-e08b4cac3105",
        "photo-1503342217505-b0a15ec3261c",
        "photo-1515886657613-9f3515b0c78f",
        "photo-1525507119028-ed4c629a60a3",
        "photo-1551488831-00ddcb6c6bd3",
        "photo-1562157873-818bc0726f68",
        "photo-1576566588028-4147f3842f27",
        "photo-1583743814966-8936f5b7be1a",
        "photo-1598033129183-c4f50c736f10",
        "photo-1603252109303-2751441dd157",
        "photo-1618354691373-d851c5c3a990",
        "photo-1627225924765-552d49cf47ad"
    ],

    electronics: [
        "photo-1496181133206-80ce9b88a853",
        "photo-1511707171634-5f897ff02aa9",
        "photo-1505740420928-5e560c06d30e",
        "photo-1523275335684-37898b6baf30",
        "photo-1516035069371-29a1b244cc32",
        "photo-1583394838336-acd977736f90",
        "photo-1546868871-7041f2a55e12",
        "photo-1592899677977-9c10ca588bbd",
        "photo-1498049794561-7780e7231661",
        "photo-1526738549149-8e07eca6c147",
        "photo-1546054454-aa26e2b734c7",
        "photo-1588872657578-7efd1f1555ed",
        "photo-1598327105666-5b89351aff97",
        "photo-1606041011872-596597976b25",
        "photo-1606220945770-b5b6c2c55bf1",
        "photo-1611532736597-de2d4265fba3",
        "photo-1616410011236-7a42121dd981",
        "photo-1625842268584-8f3296236761",
        "photo-1632633173522-6e9a9f3a5e8d",
        "photo-1661963212517-830bbb7d76fc"
    ],

    home: [
        "photo-1600210492486-724fe5c67fb0",
        "photo-1616486338812-3dadae4b4ace",
        "photo-1600566753086-00f18fb6b3ea",
        "photo-1485955900006-10f4d324d411",
        "photo-1618221195710-dd6b41faaea6",
        "photo-1616486029423-aaa4789e8c9a",
        "photo-1600607687939-ce8a6c25118c",
        "photo-1600607687920-4e2a09cf159d",
        "photo-1615874694520-474822394e73",
        "photo-1600210491369-e753d80a41f3",
        "photo-1600566753190-17f0baa2a6c3",
        "photo-1600585154340-be6161a56a0c",
        "photo-1600573472591-ee6b68d14c68",
        "photo-1600566752355-35792bedcfea",
        "photo-1617806118233-18e1de247200",
        "photo-1617104678098-de229db51175",
        "photo-1618220179428-22790b461013",
        "photo-1600566753086-00f18fb6b3ea",
        "photo-1600210492486-724fe5c67fb0",
        "photo-1616486338812-3dadae4b4ace"
    ],

    sports: [
        "photo-1544367567-0f2fcb009e0b",
        "photo-1531415074968-036ba1b575da",
        "photo-1583454110551-21f2fa2afe61",
        "photo-1517836357463-d25dfeac3438",
        "photo-1538805060514-97d9cc17730c",
        "photo-1518611012118-696072aa579a",
        "photo-1571019613454-1cb2f99b2d8b",
        "photo-1574629810360-7efbbe195018",
        "photo-1517649763962-0c623066013b",
        "photo-1530549387789-4c1017266635",
        "photo-1461896836934-ffe607ba8211",
        "photo-1526506118085-60ce8714f8c5",
        "photo-1599058917212-d750089bc07c",
        "photo-1546483875-ad9014c88eba",
        "photo-1552674605-db6ffd4facb5",
        "photo-1576678927484-cc907957088c",
        "photo-1584464491033-06628f3a6b7b",
        "photo-1593079831268-3381b0db4a77",
        "photo-1605296867424-35fc25c9212a",
        "photo-1622279457486-62dcc4a431d6"
    ],

    books: [
        "photo-1544947950-fa07a98d237f",
        "photo-1512820790803-83ca734da794",
        "photo-1543002588-bfa74002ed7e",
        "photo-1495446815901-a7297e633e8d",
        "photo-1519682337058-a94d519337bc",
        "photo-1516979187457-637abb4f9353",
        "photo-1517842645767-c639042777db",
        "photo-1532012197267-da84d127e765",
        "photo-1511108690759-009324a90311",
        "photo-1513001900722-370f803f498d",
        "photo-1510172951991-856a654063f9",
        "photo-1497633762265-9d179a990aa6",
        "photo-1507842217343-583bb7270b66",
        "photo-1524578271613-d550eacf6090",
        "photo-1509266272358-7701da638078",
        "photo-1519682577862-22b62b24e493",
        "photo-1509021436665-8f07dbf5bf1d",
        "photo-1476275466078-4007374efbbe",
        "photo-1524995997946-a1c2e315a42f",
        "photo-1519682337058-a94d519337bc"
    ]
};

// All 25 actual MongoDB category IDs
const categoryGroups = {
    "6af8d392816236768136ed60": "electronics", // Electronics
    "6af8d392816236768136ed61": "fashion",     // Fashion
    "6af8d392816236768136ed62": "home",        // Home & Kitchen
    "6af8d392816236768136ed63": "books",       // Books
    "6af8d392816236768136ed64": "sports",      // Sports

    "6afc91f5171361bdf9e79872": "fashion",     // Beauty
    "6afc91f5171361bdf9e79873": "fashion",     // Jewellery
    "6afc91f5171361bdf9e79874": "fashion",     // Men Clothing
    "6afc91f5171361bdf9e79875": "fashion",     // Women Clothing
    "6afc91f5171361bdf9e79876": "fashion",     // Kids Clothing

    "6afc91f5171361bdf9e79877": "electronics", // Mobiles
    "6afc91f5171361bdf9e79878": "electronics", // Laptops
    "6afc91f5171361bdf9e79879": "electronics", // Headphones
    "6afc91f5171361bdf9e7987a": "electronics", // Cameras
    "6afc91f5171361bdf9e7987b": "home",        // Kitchen Appliances

    "6afc91f5171361bdf9e7987c": "electronics", // Watches
    "6afc91f5171361bdf9e7987d": "fashion",     // Footwear
    "6afc91f5171361bdf9e7987e": "fashion",     // Bags
    "6afc91f5171361bdf9e7987f": "sports",      // Toys
    "6afc91f5171361bdf9e79880": "electronics", // Gaming

    "6afc91f5171361bdf9e79881": "home",        // Furniture
    "6afc91f5171361bdf9e79882": "home",        // Grocery
    "6afc91f5171361bdf9e79883": "home",        // Pet Supplies
    "6afc91f5171361bdf9e79884": "sports",      // Fitness
    "6afc91f5171361bdf9e79885": "books"        // Stationery
};

async function updateImages() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected!");

        const products = await Product.find({});

        const counters = {};
        Object.keys(categoryGroups).forEach(id => {
            counters[id] = 0;
        });

        let updated = 0;
        let unmatched = 0;
        let failed = 0;

        console.log("Total products found:", products.length);

        for (const product of products) {
            try {
                const categoryId = String(
                    product.category?._id || product.category || ""
                );

                const imageGroup = categoryGroups[categoryId];

                if (!imageGroup) {
                    unmatched++;
                    console.log("Category not matched:", product.name, categoryId);
                    continue;
                }

                const images = imageCollections[imageGroup];

                // Repeat the collection instead of skipping products
                const index = counters[categoryId] % images.length;

                const imageUrl =
                    `https://images.unsplash.com/${images[index]}?auto=format&fit=crop&w=800&q=85`;

                product.image = imageUrl;
                product.images = [imageUrl];

                await product.save();

                counters[categoryId]++;
                updated++;

                console.log(
                    `Updated ${updated}/${products.length}: ${product.name}`
                );

            } catch (error) {
                failed++;
                console.log(
                    "Failed:",
                    product.name,
                    error.message
                );
            }
        }

        console.log("\n========== FINAL REPORT ==========");
        console.log("Total products:", products.length);
        console.log("Successfully updated:", updated);
        console.log("Unmatched categories:", unmatched);
        console.log("Failed updates:", failed);
        console.log("==================================");

    } catch (error) {
        console.log("ERROR:", error.message);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("MongoDB Disconnected!");
        }
    }
}

updateImages();
