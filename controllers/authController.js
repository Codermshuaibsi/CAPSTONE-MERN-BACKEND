const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Create a JWT token that is valid for 30 days
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register a new user
// @route   POST /api/auth/register
const registerUser = async (req, res, next) => {
    try {
        const { name, email, phone, password } = req.body;

        // Validate input
        if (!name || !email || !phone || !password) {
            res.status(400);
            throw new Error("Please fill all the fields");
        }

        if (password.length < 6) {
            res.status(400);
            throw new Error("Password must be at least 6 characters");
        }

        // Check if the user already exists
        const userExists = await User.findOne({ email: email.toLowerCase() });
        if (userExists) {
            res.status(400);
            throw new Error("User already exists with this email");
        }

        // Create the user (password is hashed in the User model)
        const user = await User.create({ name, email, phone, password });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Login a user
// @route   POST /api/auth/login
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            res.status(400);
            throw new Error("Please enter email and password");
        }

        // Find the user by email
        const user = await User.findOne({ email: email.toLowerCase() });

        // Check the password
        if (user && (await user.matchPassword(password))) {
            res.status(200).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401);
            throw new Error("Invalid email or password");
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get the logged in user's profile
// @route   GET /api/auth/profile
const getProfile = async (req, res, next) => {
    try {
        // req.user is set by the protect middleware
        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};

module.exports = { registerUser, loginUser, getProfile };