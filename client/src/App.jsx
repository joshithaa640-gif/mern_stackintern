import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login' 
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import StudentDetails from './components/StudentDetails'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Crash from './pages/Crash'
import Register from './pages/Register'
import Aiassistant from "./components/Aiassistant";
//import Login from './pages/login'
const App = () => {
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar/>
 
      <div className="flex flex-1">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path="/" element={<DashBoard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/students" element={<Students/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/Crash" element={<Crash/>}/>
          <Route path="/Register" element={<Register/>}/>
          <Route path="/login" element ={<Login/>}/>
          <Route path="/ai-assistant" element={<Aiassistant />} />
        </Routes>
        </ErrorBoundary>
        {/* <Counter/> */}
        
      </div>
      <Footer/>
      {/* <Login/>
      <UserInput/>  */}
    </div>
  )
}

export default App