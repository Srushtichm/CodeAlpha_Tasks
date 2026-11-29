
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { getProfile, updateProfile, followUser, getAllUsers } = require("../controllers/userController");
router.get("/", getAllUsers);
// View user profile
router.get("/:id", getProfile);

// Update own profile
router.put("/profile/update", protect, updateProfile);

// Follow / Unfollow user
router.put("/:id/follow", protect, followUser);

module.exports = router;
