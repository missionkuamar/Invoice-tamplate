// components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaGamepad, FaBell, FaUserCircle } from 'react-icons/fa';

const Navbar = ({ sidebarOpen, setSidebarOpen, playerData }) => {
  const location = useLocation();
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20 ">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-white/10 transition-all"
          >
            <FaBars className="text-cyan-400 text-xl" />
          </button>
          
          <Link to="/" className="flex items-center gap-2">
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg rotate-45" />
              <FaGamepad className="absolute inset-0 m-auto text-white text-sm -rotate-45" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hidden sm:inline">
              GAMING_PORTFOLIO
            </span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-gray-400">ONLINE</span>
          </div>
          
          <button className="p-2 rounded-lg hover:bg-white/10 transition-all relative">
            <FaBell className="text-gray-400 text-lg" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          
          <Link to="/profile" className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/10 transition-all">
            <FaUserCircle className="text-cyan-400 text-2xl" />
            <span className="hidden md:inline text-sm text-white">Level {playerData.level}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;