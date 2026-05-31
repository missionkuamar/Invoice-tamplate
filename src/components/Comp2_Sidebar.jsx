// components/Comp2_Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, FaTachometerAlt, FaCodeBranch, FaTrophy, 
   FaUser, FaListOl, FaEnvelope, FaSignOutAlt 
} from 'react-icons/fa';
import { MdRadar } from "react-icons/md";
const menuItems = [
  { path: '/', icon: <FaHome />, label: 'Home', color: 'cyan' },
  { path: '/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard', color: 'blue' },
  { path: '/skills', icon: <FaCodeBranch />, label: 'Skills', color: 'purple' },
  { path: '/achievements', icon: <FaTrophy />, label: 'Achievements', color: 'yellow' },
  { path: '/radar', icon: <MdRadar />, label: 'Radar', color: 'green' },
  { path: '/profile', icon: <FaUser />, label: 'Profile', color: 'pink' },
  { path: '/leaderboard', icon: <FaListOl />, label: 'Leaderboard', color: 'orange' },
  { path: '/contact', icon: <FaEnvelope />, label: 'Contact', color: 'red' },
];

const Comp2_Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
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
                  flex items-center gap-3 px-3 py-3 mb-2 rounded-xl transition-all duration-300 group
                  ${isActive 
                    ? `bg-gradient-to-r from-${item.color}-500/20 to-purple-500/20 text-${item.color}-400 border border-${item.color}-500/30` 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                  ${!sidebarOpen && 'lg:justify-center'}
                `}
              >
                <span className="text-xl group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className={`transition-all ${!sidebarOpen && 'lg:hidden'} font-medium`}>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          
          <div className="p-3 border-t border-white/10">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            >
              <FaSignOutAlt className="text-xl" />
              <span className={`transition-all ${!sidebarOpen && 'lg:hidden'}`}>Logout</span>
            </motion.button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Comp2_Sidebar;