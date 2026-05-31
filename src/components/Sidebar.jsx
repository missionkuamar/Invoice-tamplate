// components/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, FaTachometerAlt, FaCodeBranch, FaTrophy, 
   FaUser, FaListOl, FaSignOutAlt 
} from 'react-icons/fa';
import { MdRadar } from "react-icons/md";
const menuItems = [
  { path: '/', icon: <FaHome />, label: 'Home' },
  { path: '/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
  { path: '/skills', icon: <FaCodeBranch />, label: 'Skills' },
  { path: '/achievements', icon: <FaTrophy />, label: 'Achievements' },
  { path: '/radar', icon: <MdRadar />, label: 'Radar' },
  { path: '/profile', icon: <FaUser />, label: 'Profile' },
  { path: '/leaderboard', icon: <FaListOl />, label: 'Leaderboard' },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 20 }}
        className={`fixed left-0 top-0 bottom-0 z-50 w-64 bg-black/90 backdrop-blur-xl border-r border-cyan-500/20 pt-20 transition-all lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:-translate-x-0 lg:w-20'}`}
      >
        <div className="flex flex-col h-full">
          <nav className="flex-1 px-3 py-4">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 mb-2 rounded-xl transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                  ${!sidebarOpen && 'lg:justify-center'}
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className={`transition-all ${!sidebarOpen && 'lg:hidden'}`}>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          
          <div className="p-3 border-t border-white/10">
            <button className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
              <FaSignOutAlt className="text-xl" />
              <span className={`transition-all ${!sidebarOpen && 'lg:hidden'}`}>Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;