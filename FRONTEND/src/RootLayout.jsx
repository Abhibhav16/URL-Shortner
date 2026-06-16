import React from 'react'
import { Outlet } from '@tanstack/react-router'
import Navbar from './components/NavBar'

const RootLayout = () => {
  return (
    <div className="relative min-h-screen w-full text-white bg-[#030303] overflow-x-hidden pt-28 pb-12">
      {/* Background glow blobs */}
      <div className="absolute top-[-250px] right-[-200px] w-[600px] h-[600px] rounded-full bg-red-600/15 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-250px] left-[-200px] w-[600px] h-[600px] rounded-full bg-rose-700/15 blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-[35%] left-[20%] w-[500px] h-[500px] rounded-full bg-red-500/8 blur-[130px] pointer-events-none z-0" />

      <Navbar />
      <main className="relative z-10 w-full">
        <Outlet />
      </main>
    </div>
  )
}

export default RootLayout