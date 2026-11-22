const express = require("express");
const { getStats } = require("../controllers/statsController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const router = express.Router();

// Admin route (login + admin role needed)
router.get("/", protect, admin, getStats);

module.exports = router;   