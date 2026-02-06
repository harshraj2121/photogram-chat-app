import express from "express";
import protectRoute from "../middlewares/protectedRoute.js";
import { sendMessage, getMessages, getConversations } from "../controllers/messageControllers.js";

const messageRoutes = express.Router();

messageRoutes.get("/conversations", protectRoute, getConversations); // Sidebar list
messageRoutes.get("/:otherUserId", protectRoute, getMessages); // Chat history
messageRoutes.post("/", protectRoute, sendMessage); // Message bhejna

export default messageRoutes;