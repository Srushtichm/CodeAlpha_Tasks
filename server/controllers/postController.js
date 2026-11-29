
const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
    try {
        const { caption, image } = req.body;

        if (!caption || !caption.trim()) {
            return res.status(400).json({
                message: "Caption is required"
            });
        }

        const post = await Post.create({
            user: req.user,
            caption: caption.trim(),
            image: image || ""
        });

        const populatedPost = await post.populate(
            "user",
            "username profilePicture"
        );

        res.status(201).json({
            message: "Post created successfully",
            post: populatedPost
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user", "username profilePicture")
            .populate("comments.user", "username profilePicture")
            .sort({ createdAt: -1 });

        res.json(posts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// LIKE / UNLIKE POST
exports.likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const alreadyLiked = post.likes.some(
            id => id.toString() === req.user
        );

        if (alreadyLiked) {
            post.likes = post.likes.filter(
                id => id.toString() !== req.user
            );
        } else {
            post.likes.push(req.user);
        }

        await post.save();

        res.json({
            message: alreadyLiked ? "Post unliked" : "Post liked",
            likes: post.likes.length
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ADD COMMENT
exports.addComment = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        post.comments.push({
            user: req.user,
            text: text.trim()
        });

        await post.save();

        await post.populate(
            "comments.user",
            "username profilePicture"
        );

        res.status(201).json({
            message: "Comment added successfully",
            comments: post.comments
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE OWN POST
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.user.toString() !== req.user) {
            return res.status(403).json({
                message: "You can only delete your own posts"
            });
        }

        await post.deleteOne();

        res.json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
