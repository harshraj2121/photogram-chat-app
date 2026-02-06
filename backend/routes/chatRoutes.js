import express from "express";
import Message from "../models/message.js";
import verifyUser from "../middlewares/verifyUser.js";

const chatRouter = express.Router();

// Create or Get 1-to-1 Chat
chatRouter.post("/", verifyUser, async (req, res) => {
  const myId = req.user.id;
  const { userId } = req.body;

  let message = await Message.findOne({
    members: { $all: [myId, userId] },
  }).populate("members", "username name profilePic");

  if (!message) {
    message = await Message.create({
      members: [myId, userId],
    });
  }

  res.json(message);
});

// Get My Chats (Inbox)
chatRouter.get("/", verifyUser, async (req, res) => {
  const myId = req.user.id;

  const message = await Message.find({
    members: { $in: [myId] },
  })
    .populate("members", "username name profilePic")
    .sort({ updatedAt: -1 });

  res.json(message);
});

export default chatRouter;
