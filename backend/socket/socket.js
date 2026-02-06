import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();

// Express app ko HTTP server ke andar lapet rahe hain
const server = http.createServer(app);

const io = new Server(server, {
	cors: {
		origin: "http://localhost:5173", // Frontend ka URL (React)
		methods: ["GET", "POST"],
	},
});

// --- REAL TIME LOGIC ---

// Helper function: User ID se Socket ID dhundne ke liye
export const getReceiverSocketId = (receiverId) => {
	return userSocketMap[receiverId];
};

const userSocketMap = {}; // {userId: socketId}

io.on("connection", (socket) => {
	console.log("user connected", socket.id);

	const userId = socket.handshake.query.userId;

	if (userId != "undefined") userSocketMap[userId] = socket.id;

	// Sabko batao ki kaun kaun online hai
	io.emit("getOnlineUsers", Object.keys(userSocketMap));

	// Jab user disconnect ho jaye
	socket.on("disconnect", () => {
		console.log("user disconnected", socket.id);
		delete userSocketMap[userId];
		io.emit("getOnlineUsers", Object.keys(userSocketMap));
	});
});

export { app, io, server };