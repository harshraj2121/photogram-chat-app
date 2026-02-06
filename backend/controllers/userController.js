import bcrypt from "bcrypt";
import cloudinary from "../utls/cloudinary.js";
import mongoose from "mongoose";
import User from "../models/userModel.js";
import Post from "../models/postModel.js";

// GET USER PROFILE
export const getUserProfile = async (req, res) => {
	// Hum URL se query lenge, jaise: /api/users/profile/rahul
	const { username } = req.params;

	try {
		// 1. User ko dhoondho (Password aur updatedAt mat bhejna security ke liye)
		const user = await User.findOne({ username })
			.select("-password")
			.select("-updatedAt");

		if (!user) {
			return res.status(404).json({ error: "User not found" });
		}

		// 2. Us user ke saare posts dhoondho (Grid view ke liye)
		// "postedBy" field check karenge
		const posts = await Post.find({ postedBy: user._id }).sort({ createdAt: -1 });

		// 3. Dono data (User Info + Posts) bhej do
		res.status(200).json({ user, posts });

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in getUserProfile: ", error.message);
	}
};



// UPDATE USER PROFILE
export const updateUserProfile = async (req, res) => {
	const { name, email, username, password, bio } = req.body;
	let { profilePic } = req.body; // Frontend se Base64 string aayegi
	const userId = req.user._id;

	try {
		let user = await User.findById(userId);
		if (!user) return res.status(400).json({ error: "User not found" });

		// 1. Password Update Logic
		if (password) {
			const salt = await bcrypt.genSalt(10);
			const hashedPassword = await bcrypt.hash(password, salt);
			user.password = hashedPassword;
		}

		// 2. Profile Picture Update Logic
		if (profilePic) {
			// Agar pehle se koi photo thi, to use Cloudinary se delete karo
			if (user.profilePic) {
				const oldImageId = user.profilePic.split("/").pop().split(".")[0];
				await cloudinary.uploader.destroy(oldImageId);
			}

			// Nayi photo upload karo
			const uploadedResponse = await cloudinary.uploader.upload(profilePic);
			profilePic = uploadedResponse.secure_url;
			user.profilePic = profilePic;
		}

		// 3. Baaki fields update karo
		user.name = name || user.name;
		user.email = email || user.email;
		user.username = username || user.username;
		user.bio = bio || user.bio;

		// 4. Database me save karo
		user = await user.save();
        
        // 5. Password wapas mat bhejo response me
        user.password = null;

		res.status(200).json(user);

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in updateUserProfile: ", error.message);
	}
};

// ...baki functions (followUnFollowUser) same rahenge