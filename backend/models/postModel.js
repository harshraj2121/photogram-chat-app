import mongoose from "mongoose";

const postSchema = mongoose.Schema(
	{
		postedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User", // Kisne post kiya
			required: true,
		},
		text: { type: String, maxLength: 500 }, // Caption
		img: { type: String }, // Image URL (Cloudinary se aayega)
		likes: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User", // Kaun like kar raha hai
			},
		],
		Location: { type: String },
		comments: [
			{
				userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
				text: { type: String, required: true },
				userProfilePic: { type: String },
				username: { type: String },
			},
		],
	},
	{
		timestamps: true,
	}
);

const Post = mongoose.model("Post", postSchema);
export default Post;