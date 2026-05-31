// pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import XPBar from '../components/XPBar';
import StatCard from '../components/StatCard';
import Notification from '../components/Notification';

const DashboardPage = ({ playerData, setPlayerData }) => {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (message, type) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };
  
  const addXP = (amount, source) => {
    let newXP = playerData.xp + amount;
    let newLevel = playerData.level;
    let newSkillPoints = playerData.skillPoints;
    let xpToNext = playerData.xpToNext;
    
    if (newXP >= xpToNext) {
      newXP = newXP - xpToNext;
      newLevel++;
      newSkillPoints += 2;
      xpToNext = Math.floor(100 + (newLevel - 1) * 25);
      addNotification(`LEVEL UP! Now Level ${newLevel} 🔥`, 'levelup');
      addNotification(`+2 Skill Points Earned! ⭐`, 'skill');
    }
    
    setPlayerData(prev => ({
      ...prev,
      xp: newXP,
      level: newLevel,
      xpToNext: xpToNext,
      skillPoints: newSkillPoints,
      kills: source === 'ELIMINATION' ? prev.kills + 1 : prev.kills,
      headshots: source === 'HEADSHOT' ? prev.headshots + 1 : prev.headshots,
      totalXP: prev.totalXP + amount
    }));
    
    addNotification(`+${amount} XP from ${source} 🎯`, 'xp');
  };
  
  const addDeath = () => {
    setPlayerData(prev => ({
      ...prev,
      deaths: prev.deaths + 1
    }));
    addNotification('You were eliminated! 💀', 'death');
  };
  
  const stats = [
    { icon: '💀', label: 'KILLS', value: playerData.kills, color: 'red' },
    { icon: '⚰️', label: 'DEATHS', value: playerData.deaths, color: 'gray' },
    { icon: '🎯', label: 'HEADSHOTS', value: playerData.headshots, color: 'yellow' },
    { icon: '🏆', label: 'WINS', value: playerData.wins, color: 'green' },
  ];
  
  const kdRatio = playerData.deaths === 0 ? playerData.kills : (playerData.kills / playerData.deaths).toFixed(2);
  
  return (
    <div className="space-y-6">
      <Notification notifications={notifications} onClose={(id) => setNotifications(prev => prev.filter(n => n.id !== id))} />
      
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">Welcome back, Commander!</p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2">
          <span className="text-yellow-400">📊</span>
          <span className="text-sm">K/D Ratio: {kdRatio}</span>
        </div>
      </motion.div>
      
      {/* XP Bar */}
      <XPBar 
        currentXP={playerData.xp} 
        requiredXP={playerData.xpToNext} 
        level={playerData.level}
        totalXP={playerData.totalXP}
      />
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} delay={index * 0.1} />
        ))}
      </div>
      
      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addXP(10, 'ELIMINATION')}
          className="bg-gradient-to-r from-red-600 to-red-800 p-4 rounded-xl font-bold text-lg"
        >
          🔫 ELIMINATE +10 XP
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addXP(25, 'HEADSHOT')}
          className="bg-gradient-to-r from-yellow-600 to-orange-600 p-4 rounded-xl font-bold text-lg"
        >
          🎯 HEADSHOT +25 XP
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addDeath}
          className="bg-gradient-to-r from-gray-700 to-gray-900 p-4 rounded-xl font-bold text-lg"
        >
          💀 DEATH
        </motion.button>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white/5 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">📋 Recent Activity</h2>
        <div className="space-y-2">
          {[
            { action: 'Eliminated Enemy', xp: '+10 XP', time: 'Just now' },
            { action: 'Headshot Kill', xp: '+25 XP', time: '2 min ago' },
            { action: 'Level Up!', xp: '+2 SP', time: '5 min ago' },
          ].map((activity, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>{activity.action}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-cyan-400 text-sm">{activity.xp}</span>
                <span className="text-gray-600 text-xs">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;