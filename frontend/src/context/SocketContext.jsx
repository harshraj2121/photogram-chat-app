import { createContext, useContext, useEffect, useState } from "react";
import { useAuthContext } from "./AuthContext"; // Tumhara Auth Context (User login info)
import io from "socket.io-client";

const SocketContext = createContext();

export const useSocket = () => {
	return useContext(SocketContext);
};

export const SocketContextProvider = ({ children }) => {
	const [socket, setSocket] = useState(null);
	const [onlineUsers, setOnlineUsers] = useState([]);
	const { authUser } = useAuthContext(); // Assume kar rahe hain tumne AuthContext banaya hai

	useEffect(() => {
		if (authUser) {
			// 1. Connection banao
			const socket = io("http://localhost:3000", {
				query: {
					userId: authUser._id,
				},
			});

			setSocket(socket);

			// 2. Online users ki list suno
			socket.on("getOnlineUsers", (users) => {
				setOnlineUsers(users);
			});

			// Cleanup: Agar component band ho to socket bhi band karo
			return () => socket.close();
		} else {
			if (socket) {
				socket.close();
				setSocket(null);
			}
		}
	}, [authUser]);

	return (
		<SocketContext.Provider value={{ socket, onlineUsers }}>
			{children}
		</SocketContext.Provider>
	);
};