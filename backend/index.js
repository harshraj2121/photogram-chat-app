// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import connectDB from './config/db.js';
// import userRouter from './routes/userRouter.js';
// import postRouter from './routes/postRoutes.js';
// import followUser from './routes/followUserRoute.js';
// import cookieParser from 'cookie-parser';
// //dotenv
// dotenv.config();

// //app config
// const app = express();
// const port = process.env.PORT || 3000;



// //middleware
// app.use(express.json({limit: '50mb'}));
// app.use(express.urlencoded({ extended: true, limit: "50mb" }));
// app.use(cookieParser());
// app.use(cors({origin: "http://localhost:5173", credentials: true}));

// //db
// connectDB();

// app.get('/', (req, res) => res.status(200).send('Hello World!'));
// app.use('/api/user', userRouter);
// app.use('/api/post', postRouter);
// app.use('/api/follow', followUser);

// //listen
// app.listen(port, () => console.log(`Listening on localhost:${port}`));











import path from 'path'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import connectDB from './config/db.js'
import userRouter from './routes/userRouter.js'
import postRouter from './routes/postRoutes.js'
import followUser from './routes/followUserRoute.js'
import chatRouter from './routes/chatRoutes.js'
import { app, server } from "./socket/socket.js"
import messageRoutes from './routes/messageRoutes.js'


// ------------------
// DB
// ------------------
dotenv.config()
connectDB()

const port = process.env.PORT || 3000

// ------------------
// Middleware
// ------------------
app.use(express.json({ limit: '50mb' }))
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))
app.use(cookieParser())


// ------------------
// Routes
// ------------------
app.get('/', (req, res) => res.status(200).send('Hello World!'))
app.use('/api/user', userRouter)
app.use('/api/post', postRouter)
app.use('/api/follow', followUser)
app.use('/api/chat', chatRouter)
app.use("/api/messages", messageRoutes);


server.listen(port, () =>
  console.log(`Server running on localhost:${port}`)
)
