// components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, Compass, Code2, Trophy, Radar, User, 
  Award, Settings, Menu, X 
} from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'HOME' },
  { path: '/arena', icon: Compass, label: 'ARENA' },
  { path: '/skills', icon: Code2, label: 'SKILLS' },
  { path: '/trophies', icon: Trophy, label: 'TROPHIES' },
  { path: '/radar', icon: Radar, label: 'RADAR' },
  { path: '/profile', icon: User, label: 'PROFILE' },
  { path: '/leaderboard', icon: Award, label: 'RANK' },
  { path: '/settings', icon: Settings, label: 'SETTINGS' },
];

const Navbar = ({ playerData }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-premium border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg rotate-45 group-hover:rotate-90 transition-all duration-500" />
                <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold -rotate-45 group-hover:rotate-0 transition-all duration-500">
                  N
                </span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hidden sm:block">
                NEXUS ARENA
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                        isActive 
                          ? 'text-cyan-400' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm font-medium">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 bg-cyan-500/10 rounded-lg -z-10"
                          transition={{ type: "spring", duration: 0.5 }}
                        />
                      )}
                    </motion.button>
                  </Link>
                );
              })}
            </div>

            {/* Player Badge */}
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-3 bg-cyan-500/10 rounded-full px-3 py-1.5 border border-cyan-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-cyan-400 font-mono">LVL {playerData.level}</span>
              </div>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg bg-white/5"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-16 left-0 right-0 z-40 glass-premium border-b border-cyan-500/20 md:hidden"
        >
          <div className="p-4 grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}>
                  <div className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                    isActive ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-white/5'
                  }`}>
                    <Icon size={18} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;