// import React from 'react'


// const Navbar = () => {
//   return (
//      <nav className="bg-purple-900 text-2xl p-4 text-white flex flex-row-1 items-center justify-between">
//       <h1 className="text-xl font-bold">Student Management😎😉 system</h1>
//       <h1 className='text-xl'>DashBoard</h1>
//       <h1 className='text-xl'>About</h1>
//       <h1 className='tetx-x1'>Register</h1>
//     </nav>
//   )
// }

// export default Navbar
import React from 'react'
import { Link } from 'react-router-dom'


const navbar = () => {
  return (
    <nav className = "flex flex-row gap-3 bg-blue-900 text-2xl p-4 text-white">
        <h1 className = "text-xl font-bold">Student Management System🎓</h1>
        <Link to="/" className="mt-3 text-sm text-white-500 ml-9 gap-5">🏚️DashBoard</Link>
        <Link to="/about" className="mt-3 text-sm text-white-500  gap-5">🎙️About</Link>
        <Link to="/students" className="mt-3 text-sm text-white-500  gap-5">👩‍💻Students</Link>
        <Link to="/settings" className="mt-3 text-sm text-white-500  gap-5">⚙️Settings</Link>
        <Link to="/register" className="mt-3 text-sm text-white-500  gap-5">REGISTER</Link>

    </nav>
  )
}

export default navbar