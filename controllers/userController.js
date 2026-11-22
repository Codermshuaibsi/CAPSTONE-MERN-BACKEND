const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Create a JWT token that is valid for 30 days
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Get all users
// @route   GET /api/users
// @access  Admin
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Update the logged in user's profile (and optionally the password)
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        const { name, email, phone, currentPassword, newPassword } = req.body;

        // Update basic details
        if (name) user.name = name;
        if (phone) user.phone = phone;

        if (email && email.toLowerCase() !== user.email) {
            const emailTaken = await User.findOne({ email: email.toLowerCase() });
            if (emailTaken) {
                res.status(400);
                throw new Error("This email is already in use");
            }
            user.email = email.toLowerCase();
        }

        // Change password only if a new password is sent
        if (newPassword) {
            if (!currentPassword || !(await user.matchPassword(currentPassword))) {
                res.status(400);
                throw new Error("Current password is incorrect");
            }
            if (newPassword.length < 6) {
                res.status(400);
                throw new Error("New password must be at least 6 characters");
            }
            user.password = newPassword;
        }

        const updatedUser = await user.save();

        res.status(200).json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            phone: updatedUser.phone,
            role: updatedUser.role,
            token: generateToken(updatedUser._id),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Admin
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            res.status(404);
            throw new Error("User not found");
        }

        if (user.role === "admin") {
            res.status(400);
            throw new Error("Admin user cannot be deleted");
        }

        await user.deleteOne();
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = { getUsers, updateProfile, deleteUser };