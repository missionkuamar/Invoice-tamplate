import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Lock, User, Globe, Database, RefreshCw, Download, Upload } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import toast from 'react-hot-toast';

const Settings = () => {
  const { currentTheme, themes, isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const handleResetData = () => {
    if (confirm('Are you sure? This will reset all your data!')) {
      localStorage.clear();
      window.location.reload();
      toast.success('Data reset successfully!');
    }
  };

  const handleExportData = () => {
    const data = localStorage.getItem('creatorPortfolioData');
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-backup.json';
    a.click();
    toast.success('Data exported!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-gray-500 dark:text-gray-400">Customize your portfolio experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Globe className="w-5 h-5" /> Appearance</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Dark Mode</span>
              <button onClick={() => setIsDarkMode(!isDarkMode)} className={`w-12 h-6 rounded-full transition ${isDarkMode ? 'bg-purple-600' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 rounded-full bg-white transform transition ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </button>
            </div>
            <div>
              <label className="block mb-2">Theme Color</label>
              <div className="flex gap-3">
                {['default', 'ocean', 'sunset', 'forest'].map((theme) => (
                  <button key={theme} onClick={() => themes.changeTheme?.(theme)} className={`w-8 h-8 rounded-full bg-gradient-to-r ${themes[theme]?.primary} ${currentTheme === theme ? 'ring-2 ring-offset-2 ring-purple-600' : ''}`} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Bell className="w-5 h-5" /> Notifications</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Push Notifications</span>
              <button onClick={() => setNotifications(!notifications)} className={`w-12 h-6 rounded-full transition ${notifications ? 'bg-purple-600' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 rounded-full bg-white transform transition ${notifications ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span>Auto-save Data</span>
              <button onClick={() => setAutoSave(!autoSave)} className={`w-12 h-6 rounded-full transition ${autoSave ? 'bg-purple-600' : 'bg-gray-300'}`}>
                <div className={`w-5 h-5 rounded-full bg-white transform transition ${autoSave ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Data Management */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Database className="w-5 h-5" /> Data Management</h3>
          <div className="space-y-3">
            <button onClick={handleExportData} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"><Download className="w-4 h-4" /> Export Data</button>
            <button onClick={handleResetData} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"><RefreshCw className="w-4 h-4" /> Reset All Data</button>
          </div>
        </motion.div>

        {/* Account */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><User className="w-5 h-5" /> Account</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <img src="https://i.pravatar.cc/150?img=7" alt="Profile" className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold">Alex Creator</p>
                <p className="text-sm text-gray-500">alex@creatorpro.com</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition"><Lock className="w-4 h-4" /> Change Password</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;