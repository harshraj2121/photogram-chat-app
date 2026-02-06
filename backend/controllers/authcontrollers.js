import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import generateToken from "../utls/generateToken.js";
import jwt from "jsonwebtoken";



const createToken = (id) => {
	return jwt.sign({ id }, process.env.JWT_SECRET)
}

// 1. SIGNUP USER
export const signupUser = async (req, res) => {
	const { fullName, email, password } = req.body;
	const username = email.split("@")[0]; // Simple username from email

	try {
		// Check karo user pehle se hai kya
		const userExists = await User.findOne({ email });
		if (userExists) {
			return res.status(400).json({ error: "User already exists" });
		}

		// Password Hash karo (Security)
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// Naya User banao
		const newUser = new User({
			name: fullName,
			email,
			username,
			password: hashedPassword,
		});

		const user = await newUser.save();
		const token = createToken(user._id);
		res.cookie("token", token, {httpOnly: true, sameSite: "strict"}).json(
			{
				_id: user._id,
				name: user.name,
				email: user.email,
				username: user.username,
			}
		);

	} catch (error) {
		console.log("Error in signup controller", error.message);
		res.status(500).json({ error: "Internal Server Error" });
	}
};

// 2. LOGIN USER
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // User dhoondho
        const user = await User.findOne({ email });

        // Password check karo (Database wala hash vs Abhi wala plain text)
        const isPasswordCorrect = await bcrypt.compare(password, user?.password || "");

        if (!user || !isPasswordCorrect) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        // Agar sahi hai to token do
        const token = createToken(user._id);
		res.cookie("token", token, {httpOnly: true, sameSite: "strict"}).json(
			{
				_id: user._id,
				name: user.name,
				email: user.email,
				username: user.username,
			}
		);

    } catch (error) {
        console.log("Error in login controller", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

// 3. LOGOUT USER
export const logoutUser = (req, res) => {
    try {
        // Cookie ko khali kar do (expire kar do)
        res.cookie("token", "", { maxAge: 0 });
        res.status(200).json({ message: "User logged out successfully" });
    } catch (error) {
        console.log("Error in logout controller", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

// GET ALL USERS FOR SIDEBAR
export const getAllUsers = async (req, res) => {
	try {
		const currentUserId = req.user._id;
		// Saare users dhoondho jo "Main" nahi hun (-password ka matlab password mat bhejo)
		const users = await User.find({ _id: { $ne: currentUserId } }).select("-password");

		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ error: error.message });
		console.log("Error in getSuggestedUsers: ", error.message);
	}
};