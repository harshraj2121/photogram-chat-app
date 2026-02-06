import React, { useState } from 'react';
import { Image, MapPin } from 'lucide-react';
import axios from 'axios';

const CreatePost = ({ backendUrl }) => {
  const [image, setImage] = useState(false)
  const [data, setData] = useState({
    caption: "",
    location: "",
  })

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({ ...data, [name]: value });
  };
  
  // 1. Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted", data, image);
    const formData = new FormData();
    formData.append('image', image);
    formData.append('caption', data.caption);
    formData.append('location', data.location);

    try {
      const response = await axios.post(`http://localhost:3000/api/post/createpost`, formData, {withCredentials: true});
      console.log("Post created successfully:", response.data);
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  // Custom Toggle Switch Component
  const ToggleSwitch = () => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-500"></div>
    </label>
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      {/* 2. The Form Tag acts as the main card container now */}
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg w-full max-w-2xl overflow-hidden font-sans"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Create New Post</h2>
          {/* 3. Button type set to submit */}
          <button 
            type="submit"
            className="bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium px-6 py-2 rounded-lg transition-colors"
          >
            Share
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Media Upload Area */}
          <div className="w-full h-64 bg-gray-100 rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors group">
            <label htmlFor="image" className="cursor-pointer overflow-hidden">
              <div className="text-gray-400  group-hover:text-gray-500 transition-colors">
                {image ? <img src={URL.createObjectURL(image)} className='bg-cover' alt="" /> : <Image className="h-10 w-10" />}
              </div>
            </label>
            {image ? null : <p className="mt-4 text-gray-500 text-sm font-medium">Drag photos here</p>}
            {/* Optional: Actual file input hidden here */}
            <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required />
          </div>

          {/* Caption Input */}
          <div className="space-y-2">
            <label htmlFor="caption" className="text-sm font-semibold text-gray-700">Caption</label>
            <div className="relative">
              <textarea
                id="caption"
                name="caption"
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-gray-200 focus:border-gray-400 outline-none resize-none transition-all"
                rows="3"
                value={data.caption}
                onChange={onChangeHandler} required
              />
              <div className="text-right mt-1">
                <span className="text-xs text-gray-400">{data.caption.length} characters</span>
              </div>
            </div>
          </div>

          {/* Location Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              name="location"
              value={data.location}
              onChange={onChangeHandler} required
              className="block w-full pl-10 pr-3 py-3 bg-gray-100 border-none rounded-lg text-sm placeholder-gray-500 focus:ring-2 focus:ring-gray-200 outline-none"
              placeholder="Add Location"
            />
          </div>

          {/* Settings Toggles */}
          <div className="space-y-4 pt-2">
            
            {/* Tag People */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-800">Tag People</span>
              <ToggleSwitch />
            </div>

            {/* Advanced Settings */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-800">Advanced Settings</span>
              <ToggleSwitch />
            </div>

          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;