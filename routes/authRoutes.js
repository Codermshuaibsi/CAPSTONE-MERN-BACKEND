const express = require("express");
const {
    registerUser,
    loginUser,
    getProfile,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes (no login needed)
router.post("/register", registerUser);
router.post("/login", loginUser);

// Private route (login needed, so protect runs first)
router.get("/profile", protect, getProfile);

module.exports = router;