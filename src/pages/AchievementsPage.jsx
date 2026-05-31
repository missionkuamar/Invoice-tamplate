// pages/AchievementsPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AchievementCard from '../components/AchievementCard';

const achievementsList = [
  { id: 1, name: 'FIRST BLOOD', desc: 'Get your first elimination', target: 1, icon: '🩸', reward: 50, color: 'red', progress: 0 },
  { id: 2, name: 'HEADHUNTER', desc: 'Score 10 headshots', target: 10, icon: '🎯', reward: 100, color: 'yellow', progress: 0 },
  { id: 3, name: 'UNSTOPPABLE', desc: 'Get 5 eliminations', target: 5, icon: '🔥', reward: 150, color: 'orange', progress: 0 },
  { id: 4, name: 'VETERAN', desc: 'Reach 25 total kills', target: 25, icon: '⭐', reward: 200, color: 'cyan', progress: 0 },
  { id: 5, name: 'PERFECT GAME', desc: 'Maintain 2.0 K/D ratio', target: 2, icon: '🏆', reward: 300, color: 'purple', progress: 0 },
  { id: 6, name: 'SKILL MASTER', desc: 'Max out any skill', target: 5, icon: '⚡', reward: 250, color: 'green', progress: 0 },
  { id: 7, name: 'GRINDER', desc: 'Earn 1000 total XP', target: 1000, icon: '📈', reward: 500, color: 'blue', progress: 0 },
  { id: 8, name: 'LEGEND', desc: 'Reach Level 10', target: 10, icon: '👑', reward: 1000, color: 'yellow', progress: 0 },
];

const AchievementsPage = ({ playerData, setPlayerData }) => {
  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('achievements');
    return saved ? JSON.parse(saved) : achievementsList;
  });
  
  useEffect(() => {
    // Update achievements based on player data
    const updated = achievements.map(ach => {
      let progress = ach.progress;
      let unlocked = ach.unlocked;
      
      switch(ach.id) {
        case 1: progress = Math.min(playerData.kills, 1); break;
        case 2: progress = Math.min(playerData.headshots, 10); break;
        case 3: progress = Math.min(playerData.kills, 5); break;
        case 4: progress = Math.min(playerData.kills, 25); break;
        case 5: {
          const kd = playerData.deaths === 0 ? playerData.kills : playerData.kills / playerData.deaths;
          progress = Math.min(kd, 2);
          break;
        }
        case 6: {
          const maxSkill = Object.values(playerData.skills).some(s => s.level >= s.maxLevel);
          progress = maxSkill ? 1 : 0;
          break;
        }
        case 7: progress = Math.min(playerData.totalXP, 1000); break;
        case 8: progress = Math.min(playerData.level, 10); break;
        default: break;
      }
      
      const unlockedNow = !ach.unlocked && progress >= ach.target;
      if (unlockedNow) {
        // Award XP for unlocking achievement
        setPlayerData(prev => ({
          ...prev,
          totalXP: prev.totalXP + ach.reward
        }));
      }
      
      return { ...ach, progress, unlocked: unlockedNow || ach.unlocked };
    });
    
    setAchievements(updated);
    localStorage.setItem('achievements', JSON.stringify(updated));
  }, [playerData]);
  
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const completionPercent = (unlockedCount / totalCount) * 100;
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Achievements
          </h1>
          <p className="text-gray-500 text-sm">Unlock rewards and show your skills</p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-2">
          <span className="text-yellow-400">🏆</span>
          <span className="font-bold">{unlockedCount}/{totalCount}</span>
          <span className="text-gray-400 text-sm">Unlocked</span>
        </div>
      </motion.div>
      
      {/* Completion Progress */}
      <div className="bg-white/5 rounded-xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span>ACHIEVEMENT COMPLETION</span>
          <span>{Math.floor(completionPercent)}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${completionPercent}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
          />
        </div>
      </div>
      
      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((ach, index) => (
          <AchievementCard key={ach.id} achievement={ach} index={index} />
        ))}
      </div>
      
      {/* Reward Info */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl p-4 border border-yellow-500/20">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🎁</span>
          <div>
            <h3 className="font-bold text-yellow-400">Rewards System</h3>
            <p className="text-sm text-gray-400 mt-1">
              Each achievement gives bonus XP when unlocked. Complete all achievements 
              to become a true legend!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;