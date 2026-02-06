import express from 'express';
import { getAllUsers, loginUser, logoutUser, signupUser } from '../controllers/authcontrollers.js';
import protectRoute from '../middlewares/protectedRoute.js';
import { getUserProfile, updateUserProfile } from '../controllers/userController.js';

const userRouter = express.Router();

// Define your user routes here
userRouter.post('/signup', signupUser)
userRouter.post('/login', loginUser)
userRouter.post('/logout', logoutUser)
userRouter.get('/allusers',protectRoute, getAllUsers);
userRouter.get("/profile/:username", getUserProfile);
userRouter.put("/update", protectRoute, updateUserProfile);

export default userRouter;