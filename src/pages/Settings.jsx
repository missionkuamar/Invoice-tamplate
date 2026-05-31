// pages/Settings.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Moon, Sun, Monitor, Smartphone, Shield, Bell, Eye, Save } from 'lucide-react';

const Settings = () => {
  const [settings, setSettings] = useState({
    sound: true,
    music: true,
    notifications: true,
    darkMode: true,
    quality: 'high',
    sensitivity: 65,
  });

  const handleReset = () => {
    if (confirm('Reset all settings to default?')) {
      setSettings({
        sound: true,
        music: true,
        notifications: true,
        darkMode: true,
        quality: 'high',
        sensitivity: 65,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          SETTINGS
        </h1>
        <p className="text-gray-500">Customize your gaming experience</p>
      </div>

      <div className="space-y-6">
        {/* Audio Settings */}
        <div className="glass-premium rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Volume2 size={20} className="text-cyan-400" />
            AUDIO SETTINGS
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Sound Effects</span>
              <button
                onClick={() => setSettings({ ...settings, sound: !settings.sound })}
                className={`w-12 h-6 rounded-full transition-all ${settings.sound ? 'bg-cyan-500' : 'bg-gray-700'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.sound ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Background Music</span>
              <button
                onClick={() => setSettings({ ...settings, music: !settings.music })}
                className={`w-12 h-6 rounded-full transition-all ${settings.music ? 'bg-cyan-500' : 'bg-gray-700'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.music ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="glass-premium rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Monitor size={20} className="text-cyan-400" />
            DISPLAY SETTINGS
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Graphics Quality</span>
              <div className="flex gap-2">
                {['low', 'medium', 'high', 'ultra'].map(q => (
                  <button
                    key={q}
                    onClick={() => setSettings({ ...settings, quality: q })}
                    className={`px-3 py-1 rounded-lg capitalize transition-all ${
                      settings.quality === q ? 'bg-cyan-600' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-400">Mouse Sensitivity</span>
                <span className="text-cyan-400">{settings.sensitivity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.sensitivity}
                onChange={(e) => setSettings({ ...settings, sensitivity: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="glass-premium rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Bell size={20} className="text-cyan-400" />
            NOTIFICATIONS
          </h2>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Enable Notifications</span>
            <button
              onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
              className={`w-12 h-6 rounded-full transition-all ${settings.notifications ? 'bg-cyan-500' : 'bg-gray-700'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.notifications ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        {/* Gameplay Settings */}
        <div className="glass-premium rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield size={20} className="text-cyan-400" />
            GAMEPLAY
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Cross-Platform Play</span>
              <button className="w-12 h-6 rounded-full bg-cyan-500">
                <div className="w-5 h-5 bg-white rounded-full translate-x-6" />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Show Player Names</span>
              <button className="w-12 h-6 rounded-full bg-cyan-500">
                <div className="w-5 h-5 bg-white rounded-full translate-x-6" />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Auto-Queue</span>
              <button className="w-12 h-6 rounded-full bg-gray-700">
                <div className="w-5 h-5 bg-white rounded-full translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-xl font-bold flex items-center justify-center gap-2">
            <Save size={18} /> SAVE CHANGES
          </button>
          <button onClick={handleReset} className="px-6 py-3 bg-white/5 rounded-xl font-bold hover:bg-white/10 transition-colors">
            RESET
          </button>
        </div>

        {/* Version Info */}
        <div className="text-center text-xs text-gray-600 pt-4">
          NEXUS ARENA v2.4.1 • Last Updated: January 2024
        </div>
      </div>
    </div>
  );
};

export default Settings;