import React, { useState } from 'react';
import { registerUser } from '../api/user.api';
import { useDispatch } from 'react-redux';
import { login } from '../store/slice/authSlice';
import { useNavigate } from '@tanstack/react-router';

const RegisterForm = ({state}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();    
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const data = await registerUser(name, password, email);
      setLoading(false);
      dispatch(login(data.user))
      navigate({to:"/dashboard"})
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-xl border border-red-950/80 rounded-[2rem] p-8 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Glow Accent inside Card */}
        <div className="absolute top-[-50px] right-[-50px] w-28 h-28 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>

        <h2 className="text-3xl font-extrabold text-center mb-8 tracking-tight text-white">Register</h2>
        
        {error && (
          <div className="mb-6 p-4 bg-red-950/40 text-red-400 border border-red-900/40 rounded-2xl text-sm">
            {error}
          </div>
        )}
        
        <div className="mb-6">
          <label className="block text-red-400/80 text-xs font-semibold mb-2 uppercase tracking-wide" htmlFor="name">
            Full Name
          </label>
          <input
            className="w-full bg-black/60 border border-red-950/80 text-white placeholder-neutral-600 rounded-2xl py-3.5 px-4 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/30 transition-all duration-200 text-base"
            id="name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-red-400/80 text-xs font-semibold mb-2 uppercase tracking-wide" htmlFor="email">
            Email Address
          </label>
          <input
            className="w-full bg-black/60 border border-red-950/80 text-white placeholder-neutral-600 rounded-2xl py-3.5 px-4 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/30 transition-all duration-200 text-base"
            id="email"
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="mb-8">
          <label className="block text-red-400/80 text-xs font-semibold mb-2 uppercase tracking-wide" htmlFor="password">
            Password
          </label>
          <input
            className="w-full bg-black/60 border border-red-950/80 text-white placeholder-neutral-600 rounded-2xl py-3.5 px-4 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/30 transition-all duration-200 text-base"
            id="password"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
    
        
        <div className="mb-6">
          <button
            className={`bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-3.5 px-4 rounded-full focus:outline-none w-full transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] cursor-pointer border border-red-500/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            type="submit"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-neutral-400">
            Already have an account? 
            <span onClick={()=>state(true)} className="text-red-500 hover:text-red-400 hover:underline transition-all duration-200 font-semibold ml-1 cursor-pointer">
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;