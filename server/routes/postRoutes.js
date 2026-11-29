
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createPost,
    getPosts,
    likePost,
    addComment,
    deletePost
} = require("../controllers/postController");

// Get all posts
router.get("/", getPosts);

// Create post
router.post("/", protect, createPost);

// Like / Unlike post
router.put("/:id/like", protect, likePost);

// Add comment
router.post("/:id/comment", protect, addComment);

// Delete post
router.delete("/:id", protect, deletePost);

module.exports = router;
