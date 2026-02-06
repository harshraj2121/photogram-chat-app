import React from 'react'
import LoginPage from './pages/LoginPage'
import { Route, Routes } from 'react-router-dom'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import Feeds from './components/Feeds'
import Messages from './components/Messages'
import Create from './components/Create'
import Profile from './components/Profile'
import { Settings } from 'lucide-react'

const App = () => {
  const backendUrl = "http://localhost:3000/";
  return (
    <div>
      <Routes>
        <Route path="/" element={< RegisterPage />} />
        <Route path="/login" element={< LoginPage />} />

        <Route path='/home' element={<HomePage />}>
          <Route index path="feeds" element={<Feeds backendUrl={backendUrl} />} />
          {/* <Route path="messages/:id" element={<Messages backendUrl={backendUrl} />} /> */}
          <Route path="create" element={<Create backendUrl={backendUrl} />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path='home/messages' element={<Messages/>}></Route>
      </Routes>
    </div>
  )
}

export default App