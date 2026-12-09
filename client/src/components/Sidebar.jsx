import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className= " flex flex-col py-4 px-6 w-40 bg-gray-200 p-4">
      <h2 className="font-bold text-blue-900">Menu</h2>
      <Link to="/"className="mt-3 font-bold text-blue-900 ">DashBoard</Link>
      <Link to="/about" className="mt-3 font-bold text-blue-900 ">About</Link>
      <Link to="/students" className="font-bold text-blue-900 mt-3">Students</Link>
      <Link to="/settings" className="font-bold text-blue-900 mt-3">Settings</Link>
      <Link to="/crash" className="font-bold text-blue-900 mt-3">Crash text</Link>
      <Link to="/login" className="fonr-bold text-blue-900 mt-3">Login</Link>
      <Link to="/ai-assistant" className="mt-3 font-bold text-blue-900 ">AI Assistant</Link>
    </div>
  )
}

export default Sidebar