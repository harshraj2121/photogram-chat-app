import mongoose from "mongoose";

const userSchema = mongoose.Schema(
	{
		name: { type: String, required: true },
		username: { type: String, required: true, unique: true },
		email: { type: String, required: true, unique: true },
		password: { type: String, required: true, minLength: 6 },
		profilePic: { type: String, default: "" },
		bio: { type: String, default: "" },
		// Followers aur Following me hum doosre users ki IDs store karenge
		followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
		following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
	},
	{
		timestamps: true, // CreatedAt aur UpdatedAt khud ban jayega
	}
);

const User = mongoose.model("User", userSchema);
export default User;