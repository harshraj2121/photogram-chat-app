import axios from "axios";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react"
import { useEffect, useState } from "react";

const Feeds = ({backendUrl}) => {

const [feeds, setFeeds] = useState([]);  
const getFeeds = async () => {
    try {
      const response = await axios.get(`${backendUrl}api/post/publicfeed`, {
        withCredentials: true
      });
      
      setFeeds(response.data);       
      console.log("Feeds loaded:", response.data);
    } catch (error) {
      console.error("Error fetching feeds:", error);
    }
  };

  useEffect(() => {
    getFeeds();
  }, []);

  return (
    <div className="h-full w-full overflow-y-scroll pr-4 space-y-6">

      {/* POSTS */}
      {Array.isArray(feeds) && feeds.map((post) => (
        <div key={post._id} className="bg-white rounded-xl shadow-sm">
          
          {/* HEADER */}
          <div className="flex items-center gap-3 p-4">
            <div className="h-10 w-10 rounded-full bg-zinc-300" /> {/* Placeholder for profile pic */}
            <span className="font-semibold">{post.postedBy.username}</span>
          </div>

          {/* IMAGE */}
          <img
            src={post.img}
            alt="post"
            className="w-[95%] mx-auto max-h-125 object-cover border-2 border-zinc-400 rounded"
          />

          {/* ACTIONS */}
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex gap-4">
              <Heart className="cursor-pointer hover:text-red-500 transition" />
              <MessageCircle className="cursor-pointer hover:text-blue-500 transition" />
              <Send className="cursor-pointer hover:text-green-500 transition" />
            </div>
            <Bookmark className="cursor-pointer hover:text-yellow-500 transition" />
          </div>

          {/* CAPTION */}
          <div className="px-4 pb-4 flex justify-between">
            <span className="font-semibold mr-2">{post.text}</span>
            <span>{post.updatedAt.split("T")[0]}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Feeds
