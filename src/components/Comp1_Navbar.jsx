// components/Comp1_Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaGamepad, FaBell, FaUserAstronaut } from 'react-icons/fa';

const Comp1_Navbar = ({ sidebarOpen, setSidebarOpen, playerData }) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20"
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-white/10 transition-all"
          >
            <FaBars className="text-cyan-400 text-xl" />
          </motion.button>
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg rotate-45 group-hover:rotate-90 transition-all duration-300" />
              <FaGamepad className="absolute inset-0 m-auto text-white text-sm -rotate-45 group-hover:rotate-0 transition-all duration-300" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hidden sm:inline">
              CYBERVERSE
            </span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-cyan-500/10 rounded-full px-3 py-1.5 border border-cyan-500/30">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-cyan-400">LIVE</span>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-white/10 transition-all relative"
          >
            <FaBell className="text-gray-400 text-lg" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </motion.button>
          
          <Link to="/profile" className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/10 transition-all">
            <FaUserAstronaut className="text-cyan-400 text-2xl" />
            <span className="hidden md:inline text-sm text-white font-mono">LVL {playerData.level}</span>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Comp1_Navbar;