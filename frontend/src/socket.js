import { io } from "socket.io-client";

export const socket = io("http://localhost:3000", {
  withCredentials: true, // 🔥 cookie (JWT) backend ko jayega
  autoConnect: false,   // hum manually connect karenge
});