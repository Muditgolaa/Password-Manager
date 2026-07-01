import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="flex justify-between items-center p-4 py-5 h-15 mycontainer">

      <div className="logo font-bold text-2xl">
        <span className="text-green-500">&lt;</span>
        Pass
        <span className="text-green-500">OP/&gt;</span>
      </div>
      <ul>
        <li className="flex gap-3">
        <a className="hover:font-bold" href="#home">HOME</a>
        <a className="hover:font-bold" href="#about">ABOUT</a>
        <a className="hover:font-bold" href="#contact">CONTACT</a>
        </li>
      </ul>
      </div>
    </nav>
  )
}

export default Navbar