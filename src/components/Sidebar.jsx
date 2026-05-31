import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, BarChart3, Video, Brain, 
  Handshake, Settings, Home, TrendingUp, Zap 
} from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { currentTheme, themes } = useContext(ThemeContext);
  
  const menuItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/reels', icon: Video, label: 'Viral Reels' },
    { path: '/ai-workflow', icon: Brain, label: 'AI Workflow' },
    { path: '/collaborations', icon: Handshake, label: 'Collaborations' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />
      )}
      
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ duration: 0.3 }}
        className={`fixed left-0 top-0 h-full w-64 z-50 glass-card shadow-2xl`}
      >
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${themes[currentTheme].primary} flex items-center justify-center`}>
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold text-lg bg-gradient-to-r ${themes[currentTheme].primary} bg-clip-text text-transparent`}>
              CreatorPro
            </span>
          </div>
          
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${themes[currentTheme].primary} text-white shadow-md`
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {item.label === 'Dashboard' && (
                    <TrendingUp className="w-3 h-3 ml-auto" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;