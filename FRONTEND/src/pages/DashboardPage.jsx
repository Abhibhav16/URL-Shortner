import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { login } from '../store/slice/authSlice'
import { updateUserAvatar } from '../api/user.api'
import UrlForm from '../components/UrlForm'
import UserUrl from '../components/UserUrl'

const DashboardPage = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  
  const [showAvatarModal, setShowAvatarModal] = useState(false)

  const avatars = [
    '/avatars/Avatar1.jpg',
    '/avatars/Avatar2.jpg',
    '/avatars/Avatar3.jpg',
    '/avatars/Avatar4.jpg',
    '/avatars/Avatar5.jpg',
    '/avatars/Avatar6.jpg'
  ]

  const handleSelectAvatar = async (avatarUrl) => {
    try {
      const data = await updateUserAvatar(avatarUrl)
      dispatch(login(data.user))
      setShowAvatarModal(false)
    } catch (error) {
      console.error("Failed to update avatar:", error)
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-12">
      {/* Dashboard Header & Profile Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 select-none pb-4 border-b border-red-950/20">
        <div className="text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent font-sans">
            Workspace Dashboard
          </h1>
          <p className="text-neutral-400 text-sm">
            Manage your short links, monitor real-time click metrics, and generate customized brand aliases.
          </p>
        </div>
        
        {/* Avatar Section */}
        <div className="relative flex items-center space-x-3 bg-black/40 border border-red-950/80 px-4 py-2.5 rounded-2xl">
          <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)}>
            <img 
              src={user?.avatar || "/avatars/Avatar1.jpg"} 
              alt="User Avatar" 
              className="w-12 h-12 rounded-full object-cover border-2 border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)] group-hover:border-red-500 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
          </div>
          <div className="text-left">
            <p className="text-xs text-red-500 font-semibold tracking-wider uppercase">User Profile</p>
            <p className="text-sm text-white font-bold">{user?.name || "User"}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        {/* Creator Section */}
        <div className="w-full max-w-xl mx-auto space-y-4">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest pl-2 select-none border-l-2 border-red-600">
            Create Short Link
          </h2>
          <UrlForm />
        </div>

        {/* Links Analytics Section */}
        <div className="w-full space-y-4 pt-4">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest pl-2 select-none border-l-2 border-red-600">
            My Link Analytics
          </h2>
          <UserUrl />
        </div>
      </div>

      {/* Avatar Selection Modal */}
      {showAvatarModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#050505] border border-red-950/80 rounded-[2.5rem] p-6 sm:p-8 max-w-md w-full shadow-[0_0_50px_rgba(239,68,68,0.15)] relative">
            {/* Ambient light inside modal */}
            <div className="absolute top-[-50px] right-[-50px] w-28 h-28 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Choose Avatar</h3>
              <button 
                onClick={() => setShowAvatarModal(false)}
                className="text-neutral-400 hover:text-red-500 transition-colors duration-200 cursor-pointer p-1"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="text-sm text-neutral-400 mb-6 text-left">
              Select one of the 6 premium avatars below to represent your account on the workspace.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {avatars.map((avatarUrl, idx) => {
                const isSelected = user?.avatar === avatarUrl;
                return (
                  <div 
                    key={idx}
                    onClick={() => handleSelectAvatar(avatarUrl)}
                    className={`relative cursor-pointer rounded-2xl overflow-hidden aspect-square border-2 transition-all duration-300 ${
                      isSelected 
                        ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-105' 
                        : 'border-red-950/40 hover:border-red-500/50 scale-100 hover:scale-102'
                    }`}
                  >
                    <img 
                      src={avatarUrl} 
                      alt={`Avatar Option ${idx + 1}`} 
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <div className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 shadow-md">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            <button
              onClick={() => setShowAvatarModal(false)}
              className="w-full bg-black/40 hover:bg-red-950/20 text-neutral-300 hover:text-red-400 border border-red-950/80 hover:border-red-500/40 py-3 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardPage