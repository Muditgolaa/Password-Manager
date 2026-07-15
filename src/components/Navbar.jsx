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
      
      <a
        className="flex items-center justify-center gap-2 rounded-full bg-green-600 px-4 py-2 text-white shadow-md transition hover:bg-green-400"
        href="https://github.com/Muditgolaa/Password-Manager"
        target="_blank"
        rel="noreferrer"
      >
        <img className="h-5 w-5 hover:bg-green-400 object-contain bg-green-600" src="/github.svg" alt="Github logo" />
        <span className="hover:bg-green-400 font-medium">Github</span>
      </a>
      </div>
    </nav>
  )
}

export default Navbar