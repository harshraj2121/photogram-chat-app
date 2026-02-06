import express from "express";
import { followUnFollowUser } from "../controllers/followUserCont.js";
import protectRoute from "../middlewares/protectedRoute.js";

const followUser = express.Router();

// protectRoute zaroori hai kyunki login hone ke baad hi follow kar sakte hain
followUser.post("/follow/:id", protectRoute, followUnFollowUser);

export default followUser;