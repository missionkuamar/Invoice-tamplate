// pages/Arena.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Target, Skull, Trophy, Zap, RefreshCw } from 'lucide-react';

const Arena = ({ playerData, setPlayerData }) => {
  const [notifications, setNotifications] = useState([]);
  const [combatLog, setCombatLog] = useState([]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 2500);
  };

  const addCombatLog = (action, result, xp) => {
    setCombatLog(prev => [{ action, result, xp, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  };

  const handleAction = (type) => {
    let xpGain = 0;
    let actionName = '';
    
    switch(type) {
      case 'kill':
        xpGain = 15;
        actionName = 'ELIMINATION';
        setPlayerData(prev => ({ ...prev, kills: prev.kills + 1 }));
        break;
      case 'headshot':
        xpGain = 35;
        actionName = 'HEADSHOT';
        setPlayerData(prev => ({ ...prev, kills: prev.kills + 1, headshots: (prev.headshots || 0) + 1 }));
        break;
      case 'death':
        xpGain = 0;
        actionName = 'DEFEAT';
        setPlayerData(prev => ({ ...prev, deaths: prev.deaths + 1 }));
        addCombatLog('You were eliminated', 'DEFEAT', 0);
        addNotification('You were eliminated! 💀', 'death');
        return;
    }

    let newXP = playerData.xp + xpGain;
    let newLevel = playerData.level;
    let newSkillPoints = playerData.skillPoints;

    if (newXP >= playerData.xpToNext) {
      newXP = newXP - playerData.xpToNext;
      newLevel++;
      newSkillPoints += 2;
      addNotification(`LEVEL UP! Now Level ${newLevel} 🔥`, 'levelup');
      addNotification(`+2 Skill Points Earned! ✨`, 'skill');
    }

    setPlayerData(prev => ({
      ...prev,
      xp: newXP,
      level: newLevel,
      skillPoints: newSkillPoints,
      totalXP: (prev.totalXP || 0) + xpGain
    }));

    addNotification(`+${xpGain} XP from ${actionName}!`, 'xp');
    addCombatLog(actionName, 'SUCCESS', xpGain);
  };

  const killStats = [
    { label: 'KILLS', value: playerData.kills, icon: Swords, color: 'red' },
    { label: 'DEATHS', value: playerData.deaths, icon: Skull, color: 'gray' },
    { label: 'HEADSHOTS', value: playerData.headshots || 0, icon: Target, color: 'yellow' },
    { label: 'K/D RATIO', value: playerData.deaths === 0 ? playerData.kills : (playerData.kills / playerData.deaths).toFixed(2), icon: Trophy, color: 'cyan' },
  ];

  const xpPercentage = (playerData.xp / playerData.xpToNext) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Notifications */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(notif => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-4 py-3 rounded-xl glass-premium border ${
                notif.type === 'levelup' ? 'border-yellow-500' :
                notif.type === 'xp' ? 'border-green-500' :
                notif.type === 'skill' ? 'border-purple-500' : 'border-red-500'
              }`}
            >
              <span className="text-sm font-medium">{notif.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          COMBAT ARENA
        </h1>
        <p className="text-gray-500">Engage in battle and earn XP</p>
      </div>

      {/* XP Bar */}
      <div className="glass-premium rounded-xl p-6 mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">EXPERIENCE PROGRESS</span>
          <span className="text-cyan-400 font-mono">Level {playerData.level}</span>
        </div>
        <div className="relative h-4 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpPercentage}%` }}
            className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </motion.div>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>🏆 {playerData.xp} / {playerData.xpToNext} XP</span>
          <span>⚡ {playerData.skillPoints} Skill Points</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {killStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`glass-premium rounded-xl p-4 text-center border-l-4 border-${stat.color}-500`}
            >
              <Icon className={`text-${stat.color}-400 mx-auto mb-2`} size={24} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleAction('kill')}
          className="bg-gradient-to-r from-red-600 to-red-800 p-5 rounded-xl font-bold text-lg shadow-lg hover:shadow-red-500/30 transition-all"
        >
          <Swords className="inline mr-2" size={20} />
          ELIMINATE
          <span className="block text-xs opacity-80">+15 XP</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleAction('headshot')}
          className="bg-gradient-to-r from-yellow-600 to-orange-600 p-5 rounded-xl font-bold text-lg shadow-lg hover:shadow-yellow-500/30 transition-all"
        >
          <Target className="inline mr-2" size={20} />
          HEADSHOT
          <span className="block text-xs opacity-80">+35 XP</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleAction('death')}
          className="bg-gradient-to-r from-gray-700 to-gray-900 p-5 rounded-xl font-bold text-lg shadow-lg transition-all"
        >
          <Skull className="inline mr-2" size={20} />
          DEATH
          <span className="block text-xs opacity-80">Respawn</span>
        </motion.button>
      </div>

      {/* Combat Log */}
      <div className="glass-premium rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Zap size={20} className="text-cyan-400" />
          COMBAT LOG
        </h2>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {combatLog.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">No combat data yet. Start fighting!</p>
          ) : (
            combatLog.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex justify-between items-center p-3 bg-white/5 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${log.result === 'SUCCESS' ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-sm">{log.action}</span>
                </div>
                <div className="flex gap-4">
                  {log.xp > 0 && <span className="text-green-400 text-sm">+{log.xp} XP</span>}
                  <span className="text-gray-600 text-xs">{log.time}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Reset Button */}
      <div className="text-center mt-6">
        <button
          onClick={() => {
            if(confirm('Reset all progress?')) {
              localStorage.clear();
              window.location.reload();
            }
          }}
          className="text-xs text-gray-600 hover:text-gray-400 transition-colors flex items-center gap-1 mx-auto"
        >
          <RefreshCw size={12} /> RESET PROGRESS
        </button>
      </div>
    </div>
  );
};

export default Arena;