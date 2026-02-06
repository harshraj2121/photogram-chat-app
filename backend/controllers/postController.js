import Post from "../models/postModel.js"
import User from "../models/userModel.js";

export const createPost = async (req, res) => {
	try {
		const { caption, location } = req.body;
		let imgUrl = req.file.path; // Multer se mila hua image path
		const userId = req.user._id; // Middleware se mila user ID		

		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({ error: "User not found" });
		}

		const newPost = new Post({
			postedBy: userId,
			text: caption,
			location,
			img: imgUrl,
		});

		const response = await newPost.save();
		console.log(response.data)
		res.status(201).json(response);

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in createPost: ", error.message);
	}
};

export const getPublicFeedPosts = async (req, res) => {
	try {
		const publicfeedPosts = await Post.find({}).sort({ createdAt: -1 }).populate({
            path: "postedBy",
            select: "username profilePic"
        });
		res.json(publicfeedPosts);
	} catch (error) {
		console.log("Error in getPublicFeedPosts: ", error.message);
	}
}

export const getFeedPosts = async (req, res) => {
	try {
		const userId = req.user._id;

		// 1. Current user ka data nikalo taaki "following" list mil sake
		const user = await User.findById(userId);
		
		if (!user) {
			return res.status(404).json({ error: "User not found" });
		}

		// 2. Wo saare users ki IDs nikalo jinhe hum follow kar rahe hain
		const following = user.following;

		// 3. Database query:
		// "postedBy" field check karo. Agar wo ID "following" array ke andar hai ($in operator), to post le aao.
		const feedPosts = await Post.find({ postedBy: { $in: following } })
			.sort({ createdAt: -1 }) // -1 ka matlab Newest pehle (Descending order)
            .populate({
                path: "postedBy",
                select: "username profilePic"
            });

		res.status(200).json(feedPosts);

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in getFeedPosts: ", error.message);
	}
};


export const likeUnlikePost = async (req, res) => {
	try {
		const { id: postId } = req.params; // URL se Post ki ID milegi
		const userId = req.user._id; // Logged in user ki ID

		const post = await Post.findById(postId);

		if (!post) {
			return res.status(404).json({ error: "Post not found" });
		}

		// Check karo ki kya user ne pehle se like kar rakha hai?
		const userLikedPost = post.likes.includes(userId);

		if (userLikedPost) {
			// --- UNLIKE LOGIC ---
			// User ki ID ko 'likes' array se nikal do ($pull)
			await Post.updateOne({ _id: postId }, { $pull: { likes: userId } });
			res.status(200).json({ message: "Post unliked successfully" });
		} else {
			// --- LIKE LOGIC ---
			// User ki ID ko 'likes' array mein daal do (push)
			post.likes.push(userId);
			await post.save();
			res.status(200).json({ message: "Post liked successfully" });
		}

	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in likeUnlikePost: ", error.message);
	}
};