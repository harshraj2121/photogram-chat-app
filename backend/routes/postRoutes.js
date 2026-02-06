import express from "express";
import { createPost, getFeedPosts, getPublicFeedPosts, likeUnlikePost } from "../controllers/postController.js";
import protectRoute from "../middlewares/protectedRoute.js";
import upload from "../middlewares/upload.js";

const postRouter = express.Router();

postRouter.post("/createpost", protectRoute , upload.single("image"), createPost);
postRouter.get("/feed", protectRoute, getFeedPosts);
postRouter.get("/publicfeed", protectRoute, getPublicFeedPosts);
postRouter.put("/like/:id", protectRoute, likeUnlikePost); // <-- YE LINE ADD KARO

export default postRouter;