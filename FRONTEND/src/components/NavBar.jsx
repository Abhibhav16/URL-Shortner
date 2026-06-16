import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slice/authSlice';
import { logoutUser } from '../api/user.api';
import { queryClient } from '../main';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      dispatch(logout());
      queryClient.clear(); // Clear TanStack Query Cache (especially userUrls)
      navigate({ to: '/auth' });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl bg-black/40 backdrop-blur-xl border border-red-950/80 rounded-full py-3.5 px-6 z-50 flex justify-between items-center shadow-[0_0_30px_rgba(0,0,0,0.6)]">
      {/* Left side - Brand */}
      <div className="flex items-center space-x-6">
        <Link to="/" className="text-lg font-bold tracking-tight text-white flex items-center">
          ZipLnk
          <span className="h-1.5 w-1.5 bg-red-500 rounded-full ml-1 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
        </Link>
        {isAuthenticated && (
          <Link 
            to="/dashboard" 
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200"
            activeProps={{ className: 'text-red-500 font-semibold drop-shadow-[0_0_5px_rgba(239,68,68,0.4)]' }}
          >
            Dashboard
          </Link>
        )}
      </div>
      
      {/* Right side - Auth buttons */}
      <div className="flex items-center">
        {isAuthenticated ? (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2.5">
              <img 
                src={user?.avatar || "/avatars/Avatar1.jpg"} 
                alt="Avatar" 
                className="w-7 h-7 rounded-full object-cover border border-red-500/30 shadow-[0_0_8px_rgba(239,68,68,0.15)]"
              />
              <span className="text-sm text-neutral-400 hidden sm:inline">
                Welcome, <span className="text-white font-medium">{user?.name || 'User'}</span>
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-900/60 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer shadow-sm shadow-red-950/20"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            className="bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-200 shadow-[0_0_10px_rgba(220,38,38,0.3)] border border-red-500/20"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;