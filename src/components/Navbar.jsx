import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  Video, 
  Brain, 
  Handshake, 
  Settings,
  Sparkles 
} from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import { ThemeContext } from '../contexts/ThemeContext';

const Navbar = () => {
  const location = useLocation();
  const { currentTheme, themes } = useContext(ThemeContext);
  
  const navItems = [
    { path: '/', label: 'Home', icon: Sparkles },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/reels', label: 'Viral Reels', icon: Video },
    { path: '/ai-workflow', label: 'AI Workflow', icon: Brain },
    { path: '/collaborations', label: 'Brand Collabs', icon: Handshake },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="glass-card sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${themes[currentTheme].primary} flex items-center justify-center animate-float`}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold text-xl bg-gradient-to-r ${themes[currentTheme].primary} bg-clip-text text-transparent`}>
              CreatorPro
            </span>
          </div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${themes[currentTheme].primary} text-white shadow-md`
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </motion.button>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-3">
            <ThemeSelector />
            <div className="md:hidden">
              <select
                onChange={(e) => window.location.href = e.target.value}
                className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2 text-sm"
                value={location.pathname}
              >
                {navItems.map((item) => (
                  <option key={item.path} value={item.path}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;