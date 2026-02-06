// import { useEffect, useState, useRef, useContext } from "react";
// import { FiSend, FiImage, FiMoreVertical, FiPhone, FiVideo } from "react-icons/fi";
// import { useSocket } from "../context/SocketContext";
// import { useAuthContext } from "../context/AuthContext"

// const Messages = () => {

//   // --- STATE MANAGEMENT ---
//   const [conversations, setConversations] = useState([]); // List of users
//   const [selectedConversation, setSelectedConversation] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const { socket, onlineUsers } = useSocket();
//   const messageEndRef = useRef(null); // Auto-scroll ke liye

//   // const currentUser = { _id: "MY_USER_ID", username: "me" };
//   const { authUser } = useAuthContext();
//   const currentUser = authUser;


//   // 1. FETCH CONVERSATIONS (Sidebar)
//     useEffect(() => {
//         const getConversations = async () => {
//             try {
//                 const res = await fetch("http://localhost:3000/api/messages/conversations", {method: "GET",  credentials: "include",});
//                 const data = await res.json();
//                 console.log(data)
//                 if(!data.error) setConversations(data);
//             } catch (error) {
//                 console.log(error);
//             }
//         };
//         getConversations();
//     }, []);



//     // 2. FETCH MESSAGES (Jab kisi user pe click karein)
//     useEffect(() => {
//         if (!selectedConversation) return;
//         const getMessages = async () => {
//             try {
//                 const res = await fetch(`http://localhost:3000/api/messages/${selectedConversation.userId}`);
//                 const data = await res.json();
//                 if(!data.error) setMessages(data);
//             } catch (error) {
//                 console.log(error);
//             }
//         };
//         getMessages();
//     }, [selectedConversation]);

//     // 3. LISTEN FOR NEW MESSAGES (Real-time Magic ⚡)
//     useEffect(() => {
//         socket?.on("newMessage", (newMessage) => {
//             // Agar message usi bande se aaya hai jisse baat ho rahi hai, tabhi add karo
//             if (selectedConversation && newMessage.sender === selectedConversation.userId) {
//                 setMessages((prev) => [...prev, newMessage]);
//             }
//         });
//         return () => socket?.off("newMessage");
//     }, [socket, selectedConversation]);

//     // 4. SEND MESSAGE LOGIC
//     const handleSendMessage = async (e) => {
//         e.preventDefault();
//         if (!text) return;

//         try {
//             const res = await fetch("http://localhost:3000/api/messages", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     recipientId: selectedConversation.userId,
//                     message: text,
//                 }),
//             });
//             const data = await res.json();
            
//             // UI me turant add karo
//             setMessages([...messages, data]);
//             setText("");
            
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     // Auto Scroll to bottom
//     useEffect(() => {
//         messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messages]);

//   if (!authUser) {
//      return <div>Loading user data...</div>;
//   }

//   return (
//     <div className="flex h-screen bg-white border border-gray-200 rounded-lg overflow-hidden max-w-6xl mx-auto my-4 shadow-lg">
            
//             {/* --- LEFT SIDEBAR: USERS LIST --- */}
//             <div className="w-1/3 border-r border-gray-200 bg-white flex flex-col">
//                 <div className="p-4 border-b border-gray-200 font-bold text-lg flex justify-between items-center">
//                     <span>{currentUser.username}</span>
//                     <FiMoreVertical />
//                 </div>
//                 <div className="overflow-y-auto flex-1">
//                     {conversations.map((conv) => {
//                         // Assuming conv.participants[0] is the other user
//                         const otherUser = conv.participants[0]; 
//                         const isOnline = onlineUsers.includes(otherUser._id);
                        
//                         return (
//                             <div 
//                                 key={conv._id}
//                                 onClick={() => setSelectedConversation({ userId: otherUser._id, ...otherUser })}
//                                 className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition ${selectedConversation?.userId === otherUser._id ? "bg-gray-100" : ""}`}
//                             >
//                                 <div className="relative">
//                                     <img src={otherUser.profilePic || "https://bit.ly/dan-abramov"} className="w-12 h-12 rounded-full object-cover" />
//                                     {isOnline && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>}
//                                 </div>
//                                 <div>
//                                     <p className="font-semibold text-sm">{otherUser.username}</p>
//                                     <p className="text-xs text-gray-500 truncate w-40">Click to chat</p>
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>
//             </div>

//             {/* --- RIGHT SIDE: CHAT WINDOW --- */}
//             <div className="w-2/3 flex flex-col bg-white">
//                 {selectedConversation ? (
//                     <>
//                         {/* Chat Header */}
//                         <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
//                             <div className="flex items-center gap-3">
//                                 <img src={selectedConversation.profilePic || "https://bit.ly/dan-abramov"} className="w-8 h-8 rounded-full" />
//                                 <span className="font-bold">{selectedConversation.username}</span>
//                             </div>
//                             <div className="flex gap-4 text-gray-600">
//                                 <FiPhone className="cursor-pointer" />
//                                 <FiVideo className="cursor-pointer" />
//                                 <FiMoreVertical className="cursor-pointer" />
//                             </div>
//                         </div>

//                         {/* Messages Area */}
//                         <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
//                             {messages.map((msg, idx) => {
//                                 const isMe = msg.sender === currentUser._id;
//                                 return (
//                                     <div key={idx} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
//                                         <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${isMe ? "bg-blue-500 text-white rounded-br-none" : "bg-gray-200 text-gray-800 rounded-bl-none"}`}>
//                                             {msg.img && <img src={msg.img} className="w-full rounded-md mb-2" />}
//                                             <p>{msg.text}</p>
//                                         </div>
//                                     </div>
//                                 );
//                             })}
//                             <div ref={messageEndRef} />
//                         </div>

//                         {/* Input Area */}
//                         <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 flex items-center gap-2">
//                             <FiImage className="text-gray-500 text-xl cursor-pointer hover:text-gray-700" />
//                             <input 
//                                 type="text" 
//                                 placeholder="Message..." 
//                                 className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
//                                 value={text}
//                                 onChange={(e) => setText(e.target.value)}
//                             />
//                             {text && (
//                                 <button type="submit" className="text-blue-500 font-bold text-sm hover:text-blue-700">
//                                     Send
//                                 </button>
//                             )}
//                         </form>
//                     </>
//                 ) : (
//                     // No Conversation Selected
//                     <div className="flex flex-col items-center justify-center h-full text-gray-400">
//                         <FiSend size={50} className="mb-4 p-4 bg-gray-100 rounded-full" />
//                         <p className="text-lg">Select a conversation to start messaging</p>
//                     </div>
//                 )}
//             </div>
//         </div>
//   )
// }

// export default Messages
























// // import axios from 'axios'
// // import React, { useEffect } from 'react'
// // import { useParams } from 'react-router-dom'

// // const Messages = ({backendUrl}) => {
// //   const userId = useParams()
// //   console.log(userId)
// //   const getUser = async () => {
// //     response = await axios.get(`${backendUrl}api/user/userbyid/${userId}`, {withCredentials: true})
// //     console.log(response)
// //     return response
// //   }

// //   useEffect(()=>{
// //     getUser();
// //   },[])
// //   return (
// //     <div className='h-screen w-full flex flex-col items-center justify-start bg-white p-3 rounded-md'>
// //       <div className='w-full h-15 flex items-center justify-start gap-5 pl-4 bg-green-200'>
// //         <div className='w-10 aspect-square bg-red-700 rounded-full'></div>
// //         <div className='flex flex-col items-start justify-center'>
// //           <p className='text-xl font-semibold'>Username</p>
// //           <p className='text-[11px] text-zinc-600'>Connected</p>
// //         </div>
// //       </div>

// //       <div className="w-full h-[60vh] flex flex-col-reverse gap-3 overflow-y-auto p-2">
// //         {Array(10).fill("").map((_, i) => (
// //           <div
// //             key={i}
// //             className="bg-green-300 p-2 relative max-w-[70%] rounded-lg"
// //           >
// //             <p className="text-sm font-semibold">
// //               User:{" "}
// //               <span className="text-sm font-light">
// //                 Actual Message Actual Message Actual Message Actual Message Actual Message
// //               </span>
// //             </p>
// //             <span className="text-[10px] absolute font-semibold right-2 bottom-1 text-zinc-600">
// //               10:14 am
// //             </span>
// //           </div>
// //         ))}
// //       </div>




// //       <form className='w-full h-[15%] relative flex items-center justify-center'>
// //         <textarea name="sentmessage" id="" placeholder='Message here.....' className='w-full h-[65%] p-3 bg-zinc-200 py-4  rounded resize-none outline-none'></textarea>
// //         <button type='submit' className='absolute right-10 py-2 px-4 text-white font-semibold rounded-xl bg-green-500'>send</button>
// //       </form>
// //     </div>
// //   )
// // }

// // export default Messages




import { useEffect, useState, useRef } from "react";
import { FiSend, FiImage, FiMoreVertical, FiPhone, FiVideo } from "react-icons/fi";
import { useAuthContext } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";

const Messages = () => {
    const { authUser } = useAuthContext();
    const { socket, onlineUsers } = useSocket();
    
    const [allUsers, setAllUsers] = useState([]); // Conversations ki jagah ab All Users
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    
    const messageEndRef = useRef(null);

    // 1. FETCH ALL USERS (Sidebar ke liye)
    useEffect(() => {
        const getAllUsers = async () => {
            try {
                // Hum nayi API use kar rahe hain jo sabko lati hai
                const res = await fetch("http://localhost:3000/api/user/allusers", {method: "GET",  credentials: "include",}); 
                const data = await res.json();
                
                if(data.error) {
                    console.log(data.error);
                    return;
                }
                setAllUsers(data);
            } catch (error) {
                console.log(error);
            }
        };
        getAllUsers();
    }, []);

    // 2. FETCH MESSAGES (Jab kisi user pe click karein)
    useEffect(() => {
        if (!selectedConversation) return;

        const getMessages = async () => {
            try {
                setMessages([]); // Load hone se pehle purane messages saaf karo
                const res = await fetch(`http://localhost:3000/api/messages/${selectedConversation._id}`, {method: "GET",  credentials: "include",});
                const data = await res.json();
                if(!data.error) setMessages(data);
            } catch (error) {
                console.log(error);
            }
        };
        getMessages();
    }, [selectedConversation]);

    // 3. REAL-TIME LISTENER
    useEffect(() => {
        socket?.on("newMessage", (newMessage) => {
            // Agar message usi bande se aaya hai jiska chat khula hai
            if (selectedConversation && newMessage.sender === selectedConversation._id) {
                setMessages((prev) => [...prev, newMessage]);
            }
        });
        return () => socket?.off("newMessage");
    }, [socket, selectedConversation]);

    // 4. SEND MESSAGE
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!text) return;

        try {
            const res = await fetch("http://localhost:3000/api/messages", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    recipientId: selectedConversation._id,
                    message: text,
                }),
            });
            const data = await res.json();
            setMessages([...messages, data]);
            setText("");
        } catch (error) {
            console.log(error);
        }
    };

    // Auto Scroll
    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex h-[80vh] bg-white border border-gray-200 rounded-lg overflow-hidden max-w-6xl mx-auto my-4 shadow-lg">
            
            {/* --- LEFT SIDEBAR: ALL USERS LIST --- */}
            <div className="w-1/3 border-r border-gray-200 bg-white flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <span className="font-bold text-lg">Chats</span>
                    <p className="text-xs text-gray-500">Select a user to start chatting</p>
                </div>
                
                <div className="overflow-y-auto flex-1">
                    {allUsers.map((user) => {
                        // Check karo user online hai ya nahi
                        const isOnline = onlineUsers.includes(user._id);
                        const isSelected = selectedConversation?._id === user._id;

                        return (
                            <div 
                                key={user._id}
                                onClick={() => setSelectedConversation(user)}
                                className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition border-b border-gray-100 ${isSelected ? "bg-blue-50 border-l-4 border-l-blue-500" : ""}`}
                            >
                                <div className="relative">
                                    <img src={user.profilePic || "https://bit.ly/dan-abramov"} className="w-12 h-12 rounded-full object-cover" />
                                    {isOnline && <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></span>}
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-800">{user.username}</p>
                                    <p className="text-xs text-gray-500 truncate w-40">
                                        {isOnline ? "Online" : "Offline"}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* --- RIGHT SIDE: CHAT WINDOW --- */}
            <div className="w-2/3 flex flex-col bg-white">
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                            <div className="flex items-center gap-3">
                                <img src={selectedConversation.profilePic || "https://bit.ly/dan-abramov"} className="w-10 h-10 rounded-full" />
                                <div>
                                    <span className="font-bold block text-gray-800">{selectedConversation.username}</span>
                                    <span className="text-xs text-green-500 font-medium">
                                        {onlineUsers.includes(selectedConversation._id) ? "Active Now" : "Offline"}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-5 text-gray-500 text-xl">
                                <FiPhone className="cursor-pointer hover:text-gray-800" />
                                <FiVideo className="cursor-pointer hover:text-gray-800" />
                                <FiMoreVertical className="cursor-pointer hover:text-gray-800" />
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                            {messages.length === 0 && (
                                <div className="text-center text-gray-400 mt-20">
                                    <p className="text-4xl mb-2">👋</p>
                                    <p className="text-lg font-medium text-gray-600">No messages yet</p>
                                    <p className="text-sm">Send a message to start the conversation.</p>
                                </div>
                            )}
                            {messages.map((msg, idx) => {
                                const isMe = msg.sender === authUser._id;
                                return (
                                    <div key={idx} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                                        <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm shadow-sm ${isMe ? "bg-blue-600 text-white rounded-br-none" : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"}`}>
                                            {msg.img && <img src={msg.img} className="w-full rounded-md mb-2" />}
                                            <p>{msg.text}</p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messageEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSendMessage} className="p-3 m-3 bg-white border border-gray-300 rounded-full flex items-center gap-2 shadow-sm">
                            <FiImage className="text-gray-400 text-xl cursor-pointer hover:text-gray-600 ml-2" />
                            <input 
                                type="text" 
                                placeholder="Message..." 
                                className="flex-1 bg-transparent border-none focus:outline-none text-sm px-2"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                            />
                            <button 
                                type="submit" 
                                className={`p-2 rounded-full transition ${text ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-400"}`}
                                disabled={!text}
                            >
                                <FiSend />
                            </button>
                        </form>
                    </>
                ) : (
                    // Empty State
                    <div className="flex flex-col items-center justify-center h-full text-gray-400 bg-gray-50">
                        <div className="p-6 bg-white rounded-full mb-4 shadow-sm">
                            <FiSend size={40} className="text-blue-500" />
                        </div>
                        <p className="text-xl font-bold text-gray-700">Your Messages</p>
                        <p className="text-sm mt-1">Select any user from the list to chat.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;