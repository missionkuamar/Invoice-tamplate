// src/components/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Instagram,
  Youtube,
  Video,
  Bot,
  Handshake,
  Calendar,
  BarChart3,
  Settings,
  Sparkles,
  Menu,
  X
} from 'lucide-react';

const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/instagram', icon: Instagram, label: 'Instagram' },
    { path: '/youtube', icon: Youtube, label: 'YouTube' },
    { path: '/reels', icon: Video, label: 'Viral Reels' },
    { path: '/ai-workflow', icon: Bot, label: 'AI Workflow' },
    { path: '/collaborations', icon: Handshake, label: 'Brand Collabs' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/insights', icon: BarChart3, label: 'Insights' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-purple-600" />
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            CreatorPort
          </span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">SaaS Analytics Platform</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl p-4">
          <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">Pro Plan</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">$29<span className="text-xs">/mo</span></p>
          <button className="mt-2 w-full py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white text-xs">
            Upgrade
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-purple-600 rounded-lg text-white"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 z-30 hidden md:flex flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileOpen(false)} />
          <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-900 z-40 md:hidden flex flex-col">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
};

export default Sidebar;