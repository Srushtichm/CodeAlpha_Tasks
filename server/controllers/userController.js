
const User = require("../models/User");

// GET USER PROFILE
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select("-password")
            .populate("followers", "username profilePicture")
            .populate("following", "username profilePicture");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
    try {
        const { bio, profilePicture } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user,
            { bio, profilePicture },
            { new: true, runValidators: true }
        ).select("-password");

        res.json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// FOLLOW / UNFOLLOW USER
exports.followUser = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user);
        const targetUser = await User.findById(req.params.id);

        if (!currentUser || !targetUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (req.user === req.params.id) {
            return res.status(400).json({
                message: "You cannot follow yourself"
            });
        }

        const alreadyFollowing = currentUser.following.some(
            id => id.toString() === req.params.id
        );

        if (alreadyFollowing) {
            currentUser.following.pull(req.params.id);
            targetUser.followers.pull(req.user);
        } else {
            currentUser.following.addToSet(req.params.id);
            targetUser.followers.addToSet(req.user);
        }

        await currentUser.save();
        await targetUser.save();

        res.json({
            message: alreadyFollowing
                ? "Unfollowed successfully"
                : "Followed successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password");

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
