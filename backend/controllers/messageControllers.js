import Conversation from "../models/conversationModel.js";
import Message from "../models/message.js";
import { getReceiverSocketId, io } from "../socket/socket.js"; // Socket wala magic yahan hai
import cloudinary from "../utls/cloudinary.js";

// 1. MESSAGE BHEJNA
export const sendMessage = async (req, res) => {
	try {
		const { recipientId, message } = req.body;
		let { img } = req.body; // Agar photo bhej rahe ho chat me
		const senderId = req.user._id;

		// A. Check karo conversation pehle se hai kya?
		let conversation = await Conversation.findOne({
			participants: { $all: [senderId, recipientId] },
		});

		// Agar nahi hai, to nayi conversation shuru karo
		if (!conversation) {
			conversation = new Conversation({
				participants: [senderId, recipientId],
				lastMessage: {
					text: message,
					sender: senderId,
				},
			});
			await conversation.save();
		}

		// B. Image Logic (Agar user ne photo bheji hai)
		if (img) {
			const uploadedResponse = await cloudinary.uploader.upload(img);
			img = uploadedResponse.secure_url;
		}

		// C. Naya Message Create karo
		const newMessage = new Message({
			conversationId: conversation._id,
			sender: senderId,
			text: message,
			img: img || "",
		});

		// D. Conversation ko update karo (Last message dikhane ke liye)
		await Promise.all([
			newMessage.save(),
			conversation.updateOne({
				lastMessage: {
					text: message,
					sender: senderId,
				},
			}),
		]);

		// --- E. REAL-TIME MAGIC (SOCKET.IO) ---
		// Receiver ka Socket ID dhoondho
		const receiverSocketId = getReceiverSocketId(recipientId);

		// Agar wo online hai, to turant message bhej do
		if (receiverSocketId) {
			io.to(receiverSocketId).emit("newMessage", newMessage);
		}

		res.status(201).json(newMessage);

	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// 2. MESSAGES LANA (CHAT HISTORY)
export const getMessages = async (req, res) => {
	const { otherUserId } = req.params;
	const userId = req.user._id;

	try {
		// Conversation dhoondho
		const conversation = await Conversation.findOne({
			participants: { $all: [userId, otherUserId] },
		});

		if (!conversation) {
			return res.status(200).json([]); // Agar baat hi nahi hui to empty array
		}

		// Us conversation ke saare messages le aao
		const messages = await Message.find({
			conversationId: conversation._id,
		}).sort({ createdAt: 1 }); // 1 ka matlab purane pehle, naye baad me

		res.status(200).json(messages);

	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

// 3. CONVERSATIONS LIST (Sidebar me dikhane ke liye)
export const getConversations = async (req, res) => {
	const userId = req.user._id;
	try {
		// Wo saari conversations lao jisme main shamil hun
		const conversations = await Conversation.find({ participants: userId }).populate({
			path: "participants",
			select: "username profilePic",
		});

		// Khud ko list se hata do (sirf samne wale ki photo dikhni chahiye)
		conversations.forEach((conversation) => {
			conversation.participants = conversation.participants.filter(
				(participant) => participant._id.toString() !== userId.toString()
			);
		});

		res.status(200).json(conversations);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};