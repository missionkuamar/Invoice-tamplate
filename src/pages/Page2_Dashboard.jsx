// pages/Page2_Dashboard.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Comp3_XPBar3D from '../components/Comp3_XPBar3D';
import Comp4_StatsCard from '../components/Comp4_StatsCard';

const Page2_Dashboard = ({ playerData, setPlayerData }) => {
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
      addNotification(`⚡ LEVEL UP! Now Level ${newLevel}`, 'levelup');
      addNotification(`⭐ +2 Skill Points Earned!`, 'skill');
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
    
    addNotification(`✨ +${amount} XP from ${source}!`, 'xp');
  };
  
  const addDeath = () => {
    setPlayerData(prev => ({
      ...prev,
      deaths: prev.deaths + 1
    }));
    addNotification('💀 You were eliminated!', 'death');
  };
  
  const stats = [
    { icon: '💀', label: 'KILLS', value: playerData.kills, color: 'red', delay: 0.1 },
    { icon: '⚰️', label: 'DEATHS', value: playerData.deaths, color: 'gray', delay: 0.2 },
    { icon: '🎯', label: 'HEADSHOTS', value: playerData.headshots, color: 'yellow', delay: 0.3 },
    { icon: '🏆', label: 'WINS', value: playerData.wins, color: 'green', delay: 0.4 },
  ];
  
  const kdRatio = playerData.deaths === 0 ? playerData.kills : (playerData.kills / playerData.deaths).toFixed(2);
  
  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(notif => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-4 py-3 rounded-xl backdrop-blur-xl border ${
                notif.type === 'levelup' ? 'bg-yellow-500/20 border-yellow-500' :
                notif.type === 'xp' ? 'bg-green-500/20 border-green-500' :
                'bg-purple-500/20 border-purple-500'
              }`}
            >
              <span className="text-sm font-bold">{notif.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">Welcome back, Commander!</p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-cyan-500/30">
          <span className="text-yellow-400">📊</span>
          <span className="text-sm font-mono">K/D: {kdRatio}</span>
        </div>
      </motion.div>
      
      {/* XP Bar */}
      <Comp3_XPBar3D 
        currentXP={playerData.xp} 
        requiredXP={playerData.xpToNext} 
        level={playerData.level}
        totalXP={playerData.totalXP}
      />
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Comp4_StatsCard key={index} {...stat} />
        ))}
      </div>
      
      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addXP(10, 'ELIMINATION')}
          className="bg-gradient-to-r from-red-600 to-red-800 p-5 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-red-500/30 transition-all"
        >
          🔫 ELIMINATE <span className="block text-sm opacity-80">+10 XP</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addXP(25, 'HEADSHOT')}
          className="bg-gradient-to-r from-yellow-600 to-orange-600 p-5 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-yellow-500/30 transition-all"
        >
          🎯 HEADSHOT <span className="block text-sm opacity-80">+25 XP</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addDeath}
          className="bg-gradient-to-r from-gray-700 to-gray-900 p-5 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
        >
          💀 DEATH <span className="block text-sm opacity-80">Respawn</span>
        </motion.button>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>📋</span> Recent Activity
        </h2>
        <div className="space-y-2">
          {[
            { action: 'Eliminated Enemy', xp: '+10 XP', time: 'Just now', icon: '🔫' },
            { action: 'Headshot Kill', xp: '+25 XP', time: '2 min ago', icon: '🎯' },
            { action: 'Level Up!', xp: '+2 SP', time: '5 min ago', icon: '⚡' },
          ].map((activity, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{activity.icon}</span>
                <span className="text-sm">{activity.action}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-cyan-400 text-sm">{activity.xp}</span>
                <span className="text-gray-600 text-xs">{activity.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page2_Dashboard;