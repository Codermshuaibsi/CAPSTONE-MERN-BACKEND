
const Product = require("../models/Product");
const {
    normalizeImageUrl,
    normalizeImageUrls,
} = require("../utils/normalizeImageUrls");

const ensureValidProductId = (id, res) => {
    if (!/^[0-9a-f]{24}$/i.test(id)) {
        res.status(400);
        throw new Error("Invalid product ID");
    }
};

// Get suitable online image according to product name
const getProductImage = (name) => {
    const productName = name.toLowerCase();

    // Electronics
    if (productName.includes("headphone") || productName.includes("earphone")) {
        return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500";
    }

    if (productName.includes("watch")) {
        return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";
    }

    if (productName.includes("power bank")) {
        return "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500";
    }

    if (productName.includes("phone") || productName.includes("mobile")) {
        return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500";
    }

    if (productName.includes("laptop") || productName.includes("macbook")) {
        return "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500";
    }

    if (productName.includes("camera")) {
        return "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500";
    }

    // Fashion
    if (productName.includes("shoe") || productName.includes("sneaker")) {
        return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500";
    }

    if (productName.includes("shirt") || productName.includes("t-shirt")) {
        return "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500";
    }

    // Home and Kitchen
    if (productName.includes("cookware") || productName.includes("non-stick")) {
        return "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500";
    }

    if (productName.includes("kettle")) {
        return "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500";
    }

    // Books
    if (productName.includes("atomic habits")) {
        return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500";
    }

    if (productName.includes("alchemist")) {
        return "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500";
    }

    if (productName.includes("book")) {
        return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500";
    }

    // Sports and Fitness
    if (productName.includes("yoga mat")) {
        return "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500";
    }

    if (productName.includes("cricket bat")) {
        return "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500";
    }

    if (productName.includes("dumbbell")) {
        return "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500";
    }

    return "https://placehold.co/500x500?text=Product";
};


// GET ALL PRODUCTS
const getProducts = async (req, res, next) => {
    try {
        const { search, category, sort, featured } = req.query;

        const filter = {};

        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        if (featured === "true") {
            filter.isFeatured = true;
        }

        let sortOption = { createdAt: -1 };

        if (sort === "price_asc") sortOption = { price: 1 };
        if (sort === "price_desc") sortOption = { price: -1 };
        if (sort === "bestselling") sortOption = { sold: -1 };

        const products = await Product.find(filter)
            .populate("category", "name")
            .sort(sortOption);

        res.status(200).json(normalizeImageUrls(req, products));
    } catch (error) {
        next(error);
    }
};


// GET SINGLE PRODUCT
const getProductById = async (req, res, next) => {
    try {
        ensureValidProductId(req.params.id, res);

        const product = await Product.findById(req.params.id)
            .populate("category", "name");

        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        res.status(200).json(normalizeImageUrls(req, product));
    } catch (error) {
        next(error);
    }
};


// CREATE PRODUCT
const createProduct = async (req, res, next) => {
    try {
        const {
            name,
            description,
            price,
            image,
            category,
            stock,
            isFeatured
        } = req.body;

        if (!name || !description || price === undefined || !category) {
            res.status(400);
            throw new Error("Please fill all required fields");
        }

        const product = await Product.create({
            name,
            description,
            price,
            image: normalizeImageUrl(req, image || getProductImage(name)),
            category,
            stock,
            isFeatured,
        });

        res.status(201).json(normalizeImageUrls(req, product));
    } catch (error) {
        next(error);
    }
};


// UPDATE PRODUCT
const updateProduct = async (req, res, next) => {
    try {
        ensureValidProductId(req.params.id, res);

        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        const {
            name,
            description,
            price,
            image,
            category,
            stock,
            isFeatured
        } = req.body;

        if (name !== undefined) product.name = name;
        if (description !== undefined) product.description = description;
        if (price !== undefined) product.price = price;

        if (image !== undefined) {
            product.image = normalizeImageUrl(
                req,
                image || getProductImage(name || product.name)
            );
        }

        if (category !== undefined) product.category = category;
        if (stock !== undefined) product.stock = stock;
        if (isFeatured !== undefined) product.isFeatured = isFeatured;

        const updatedProduct = await product.save();

        res.status(200).json(normalizeImageUrls(req, updatedProduct));
    } catch (error) {
        next(error);
    }
};


// DELETE PRODUCT
const deleteProduct = async (req, res, next) => {
    try {
        ensureValidProductId(req.params.id, res);

        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404);
            throw new Error("Product not found");
        }

        await product.deleteOne();

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
