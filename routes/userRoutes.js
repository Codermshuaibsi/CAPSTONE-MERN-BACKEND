const express = require("express");
const {
    getUsers,
    updateProfile,
    deleteUser,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const router = express.Router();

// Logged in user route
router.put("/profile", protect, updateProfile);

// Admin routes (login + admin role needed)
router.get("/", protect, admin, getUsers);
router.delete("/:id", protect, admin, deleteUser);

module.exports = router;