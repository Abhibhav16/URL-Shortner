
import React from 'react'
import UrlForm from '../components/UrlForm'

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-4 text-center max-w-5xl mx-auto">
      {/* Title */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight select-none">
        <span className="bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">Shorten Your Links.</span>
        <br />
        <span className="bg-gradient-to-r from-red-400 via-rose-500 to-red-600 bg-clip-text text-transparent">
          Expand Your Reach.
        </span>
      </h1>
      
      {/* Subtitle */}
      <p className="text-neutral-400 text-lg sm:text-xl max-w-2xl mb-12 font-light leading-relaxed select-none">
        ZipLnk is a premium, high-performance link management platform. Shrink, customize, and track your URLs with absolute simplicity.
      </p>

      {/* URL Form Container */}
      <div className="w-full max-w-xl">
        <UrlForm />
      </div>
    </div>
  )
}

export default HomePage