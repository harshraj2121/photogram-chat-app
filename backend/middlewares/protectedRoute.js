import jwt, { decode } from "jsonwebtoken";
import User from "../models/userModel.js";

const protectRoute = async (req, res, next) => {
	try {
		const token = req.cookies?.token;
		// console.log("Token in protectRoute:", token);

		if (!token) {
			return res.status(401).json({ error: "Unauthorized: No Token Provided" });
		}

		// 2. Token ko Secret Key se verify karo
		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		// 3. Token sahi hai, ab user ko database me dhoondho
		// select("-password") ka matlab hai password mat lana, baaki sab le aao
		const user = await User.findById(decoded.id).select("-password");

		if (!user) {
			return res.status(404).json({ error: "User not found" });
		}

		// 4. IMPORTANT: User ki details ko request object me jod do
		// Taaki agle function (controller) ko pata chale ki ye kaun user hai
		req.user = user;

		// 5. Sab theek hai, aage badho
		next();

	} catch (error) {
		console.log("Error in protectRoute middleware", error.message);
		return res.status(500).json({ error: "Internal Server Error" });
	}
};

export default protectRoute;