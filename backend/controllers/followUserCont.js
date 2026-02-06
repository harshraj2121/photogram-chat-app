import User from "../models/userModel.js";

// FOLLOW / UNFOLLOW USER
export const followUnFollowUser = async (req, res) => {
	try {
		const { id } = req.params; // Jisko follow karna hai uski ID
		const userToModify = await User.findById(id); // Wo banda
		const currentUser = await User.findById(req.user._id); // Main khud (Logged in user)

		// 1. Check: Khud ko follow nahi kar sakte
		if (id === req.user._id.toString()) {
			return res.status(400).json({ error: "You cannot follow/unfollow yourself" });
		}

		if (!userToModify || !currentUser) {
			return res.status(400).json({ error: "User not found" });
		}

		// 2. Check: Kya main pehle se follow kar raha hun?
		const isFollowing = currentUser.following.includes(id);

		if (isFollowing) {
			// --- UNFOLLOW LOGIC ---
			// Mere 'following' se hatao
			await User.findByIdAndUpdate(req.user._id, { $pull: { following: id } });
			// Uske 'followers' se mujhe hatao
			await User.findByIdAndUpdate(id, { $pull: { followers: req.user._id } });

			res.status(200).json({ message: "User unfollowed successfully" });
		} else {
			// --- FOLLOW LOGIC ---
			// Mere 'following' me jodo
			await User.findByIdAndUpdate(req.user._id, { $push: { following: id } });
			// Uske 'followers' me mujhe jodo
			await User.findByIdAndUpdate(id, { $push: { followers: req.user._id } });

			res.status(200).json({ message: "User followed successfully" });
		}

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in followUnFollowUser: ", error.message);
	}
};