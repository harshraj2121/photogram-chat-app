import { BellDot, LogOut, LucideMessageSquareText } from 'lucide-react'
import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom"
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const HomePage = () => {

    const [userslist, setUserslist] = useState([])
    const navStyle = ({ isActive }) =>`w-full py-3 pl-3 rounded-md transition-all duration-100 ${isActive ? "bg-zinc-400" : "hover:bg-zinc-300"}`
    const navigate = useNavigate();

    const logoutuser = async () => {
        await axios.post('http://localhost:3000/api/user/logout', {}, {withCredentials: true});
        navigate('/');
    }

    const users = async () => {
        const users = await axios.get('http://localhost:3000/api/user/allusers', {withCredentials: true});
        setUserslist(users.data);
        return users;
    }

    useEffect(() => {
        users();
    }, []);


    const chatClick= (id) => {
       navigate(`/home/messages/${id}`)
    }


  return (
    <div className='h-screen w-full overflow-hidden'>
        <div className='h-[8%] w-full px-3.5 grid grid-cols-[1fr_4fr] items-center bg-white'>
            <p>Instagram</p>
            <div className='flex items-center justify-between px-5'>
                <input className='bg-zinc-200 rounded-full h-9 w-xl placeholder:text-zinc-600 pl-4 outline-none' type="text" placeholder='search..'/>
                <div className='flex items-center justify-center gap-3'>
                    <LucideMessageSquareText />
                    <BellDot />
                    <div className='h-7 w-7 rounded-full bg-red-500 cursor-pointer' onClick={logoutuser}>
                    </div>
                </div>
            </div>
        </div>


        <div className='h-[92%] w-full grid grid-cols-[1fr_4fr]'>
            <div className='w-full h-full bg-white p-6 flex flex-col gap-3 font-semibold'>
              <NavLink to="feeds" className={navStyle}>Feeds</NavLink>
              <NavLink to="messages" className={navStyle}>Messages</NavLink>
              <NavLink to="create" className={navStyle}>Create</NavLink>
              <NavLink to="profile" className={navStyle}>Profile</NavLink>
              <NavLink to="settings" className={navStyle}>Settings</NavLink>
            </div>

            <div className='w-full h-[91vh] bg-zinc-200 grid grid-cols-[3fr_1fr]'>
                <div className='h-[91vh] w-full'>
                    <div className='h-full w-full p-2 rounded'>< Outlet /></div>
                </div>


                <div className='h-full w-full p-2'>
                    <div className='h-[90vh] w-full p-6 bg-white rounded overflow-auto'>
                        <h4 className='mb-6 text-xl font-bold'>Discover People</h4>
                        {userslist.map((item) => (
                            <div key={item._id} className='h-[17vw] w-[90%] mx-auto mt-4 bg-zinc-200 rounded-xl flex items-center justify-center gap-5 flex-col'>
                              <div className='h-32 aspect-square bg-red-500 rounded-full'></div>
                              <div className='flex items-center justify-center flex-col gap-2.5 w-full'>
                                  <span className='text-xl'>{item.username}</span>
                                  <button onClick={()=>chatClick(item._id)} className='w-[70%] rounded-xl py-2.5 bg-blue-600 text-white font-semibold cursor-pointer'>Chat</button>
                              </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HomePage