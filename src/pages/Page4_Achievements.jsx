// pages/Page4_Achievements.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Comp6_AchievementCard from '../components/Comp6_AchievementCard';

const achievementsList = [
  { id: 1, name: 'FIRST BLOOD', desc: 'Get your first elimination', target: 1, icon: '🩸', reward: 50, color: 'red', progress: 0, unlocked: false },
  { id: 2, name: 'HEADHUNTER', desc: 'Score 10 headshots', target: 10, icon: '🎯', reward: 100, color: 'yellow', progress: 0, unlocked: false },
  { id: 3, name: 'UNSTOPPABLE', desc: 'Get 5 eliminations', target: 5, icon: '🔥', reward: 150, color: 'orange', progress: 0, unlocked: false },
  { id: 4, name: 'VETERAN', desc: 'Reach 25 total kills', target: 25, icon: '⭐', reward: 200, color: 'cyan', progress: 0, unlocked: false },
  { id: 5, name: 'SKILL MASTER', desc: 'Max out any skill', target: 5, icon: '⚡', reward: 250, color: 'purple', progress: 0, unlocked: false },
  { id: 6, name: 'GRINDER', desc: 'Earn 1000 total XP', target: 1000, icon: '📈', reward: 500, color: 'green', progress: 0, unlocked: false },
];

const Page4_Achievements = ({ playerData, setPlayerData }) => {
  const [achievements, setAchievements] = useState(achievementsList);
  
  useEffect(() => {
    const updated = achievements.map(ach => {
      let progress = ach.progress;
      let unlocked = ach.unlocked;
      
      switch(ach.id) {
        case 1: progress = Math.min(playerData.kills, 1); break;
        case 2: progress = Math.min(playerData.headshots, 10); break;
        case 3: progress = Math.min(playerData.kills, 5); break;
        case 4: progress = Math.min(playerData.kills, 25); break;
        case 5: {
          const maxSkill = Object.values(playerData.skills).some(s => s.level >= s.maxLevel);
          progress = maxSkill ? 1 : 0;
          break;
        }
        case 6: progress = Math.min(playerData.totalXP, 1000); break;
        default: break;
      }
      
      const unlockedNow = !ach.unlocked && progress >= ach.target;
      if (unlockedNow) {
        setPlayerData(prev => ({
          ...prev,
          totalXP: prev.totalXP + ach.reward
        }));
      }
      
      return { ...ach, progress, unlocked: unlockedNow || ach.unlocked };
    });
    
    setAchievements(updated);
  }, [playerData]);
  
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const completionPercent = (unlockedCount / achievements.length) * 100;
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Achievements
          </h1>
          <p className="text-gray-500 text-sm">Unlock rewards and show your skills</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-500/20 rounded-full px-4 py-2 border border-yellow-500/30">
          <span className="text-yellow-400">🏆</span>
          <span className="font-bold">{unlockedCount}/{achievements.length}</span>
          <span className="text-gray-400 text-sm">Unlocked</span>
        </div>
      </motion.div>
      
      {/* Completion Progress */}
      <div className="bg-white/5 rounded-xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-mono">ACHIEVEMENT COMPLETION</span>
          <span className="text-yellow-400">{Math.floor(completionPercent)}%</span>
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
          <Comp6_AchievementCard key={ach.id} achievement={ach} index={index} />
        ))}
      </div>
      
      {/* Reward Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl p-4 border border-yellow-500/20"
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl">🎁</span>
          <div>
            <h3 className="font-bold text-yellow-400">Reward System</h3>
            <p className="text-sm text-gray-400 mt-1">
              Each achievement gives bonus XP when unlocked. Complete all to become a legend!
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Page4_Achievements;