// src/pages/Settings.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Mail, Moon, Sun, Monitor, Database, Download, Upload, RefreshCw, Shield } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';
import { defaultPortfolioData } from '../data/portfolioData';

const Settings = () => {
  const { currentTheme, setCurrentTheme, themes } = useTheme();
  const { data, updateData } = useData();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('creatorSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      setNotifications(settings.notifications);
      setEmailAlerts(settings.emailAlerts);
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem('creatorSettings', JSON.stringify({ notifications, emailAlerts }));
  };

  const exportData = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `creator-portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          updateData(imported);
          alert('Data imported successfully!');
        } catch (err) {
          alert('Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  const resetData = () => {
    if (confirm('Are you sure? This will reset all your data to default.')) {
      updateData(defaultPortfolioData);
      localStorage.removeItem('creatorPortfolioData');
      alert('Data reset to default!');
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-gray-600 to-gray-700">
            <SettingsIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-600 to-gray-700 bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your app preferences and data</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                onClick={() => setCurrentTheme(key)}
                className={`p-3 rounded-xl text-center transition-all ${
                  currentTheme === key
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                }`}
              >
                <div className="flex justify-center mb-1">
                  {key === 'dark' && <Moon className="w-4 h-4" />}
                  {key === 'light' && <Sun className="w-4 h-4" />}
                  {key === 'cyberpunk' && <Monitor className="w-4 h-4" />}
                </div>
                <span className="text-xs">{theme.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">Push Notifications</span>
              </div>
              <button
                onClick={() => { setNotifications(!notifications); saveSettings(); }}
                className={`relative w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-purple-600' : 'bg-gray-700'}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${notifications ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">Email Alerts</span>
              </div>
              <button
                onClick={() => { setEmailAlerts(!emailAlerts); saveSettings(); }}
                className={`relative w-12 h-6 rounded-full transition-colors ${emailAlerts ? 'bg-purple-600' : 'bg-gray-700'}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${emailAlerts ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </label>
          </div>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data Management</h3>
          </div>
          <div className="space-y-3">
            <button onClick={exportData} className="w-full flex items-center justify-between p-3 bg-gray-800/50 rounded-xl hover:bg-gray-700/50 transition">
              <div className="flex items-center gap-3">
                <Download className="w-4 h-4 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Export Data (JSON)</span>
              </div>
              <span className="text-xs text-gray-500">Backup</span>
            </button>
            <label className="w-full flex items-center justify-between p-3 bg-gray-800/50 rounded-xl hover:bg-gray-700/50 transition cursor-pointer">
              <div className="flex items-center gap-3">
                <Upload className="w-4 h-4 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Import Data</span>
              </div>
              <input type="file" accept=".json" onChange={importData} className="hidden" />
              <span className="text-xs text-gray-500">Restore</span>
            </label>
            <button onClick={resetData} className="w-full flex items-center justify-between p-3 bg-gray-800/50 rounded-xl hover:bg-red-900/30 transition">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-red-500" />
                <span className="text-gray-700 dark:text-gray-300">Reset to Default</span>
              </div>
              <span className="text-xs text-red-400">⚠️ Warning</span>
            </button>
          </div>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">About</h3>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-gray-600 dark:text-gray-400">Creator Portfolio v2.0.0</p>
            <p className="text-gray-600 dark:text-gray-400">SaaS Platform for Social Media Creators</p>
            <p className="text-gray-600 dark:text-gray-400">Data stored locally in your browser</p>
            <div className="pt-3 border-t border-gray-700/50">
              <p className="text-gray-500">© 2024 CreatorPort. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;