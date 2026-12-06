import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 w-full bg-gray-900 text-white">
      <div className="flex justify-between items-center px-6">
        <div>
          <img
            className="h-15 "
            src="https://cdn-icons-png.flaticon.com/128/2445/2445037.png"
            alt="Logo"
          />
        </div>

        <div className="flex gap-15 font-bold text-xl">
          <NavLink to={"/"} className="transition-colors hover:text-indigo-400">Home</NavLink>
          <NavLink to={"/single-product-page/:id"} className="transition-colors hover:text-indigo-400">Products</NavLink>
          <NavLink to={"/about"} className="transition-colors hover:text-indigo-400">About</NavLink>
          <NavLink to={"/contact"} className="transition-colors hover:text-indigo-400">Contact</NavLink>
          <NavLink to={"/services"} className="transition-colors hover:text-indigo-400">Services</NavLink>
        </div>

        <div>
          <button className='cursor-pointer px-7 py-2 bg-blue-600 border-0 rounded'>Login</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
