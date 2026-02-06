import jwt from "jsonwebtoken";

const generateToken = (userId) => {
	// 1. Token Create karo
	return jwt.sign({ userId }, process.env.JWT_SECRET)
};

export default generateToken;