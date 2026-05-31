// components/Comp6_AchievementCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Comp6_AchievementCard = ({ achievement, index }) => {
  const { name, desc, icon, target, progress, unlocked, reward, color } = achievement;
  const percentage = (progress / target) * 100;
  
  const colors = {
    red: 'from-red-600 to-red-800',
    yellow: 'from-yellow-600 to-orange-600',
    orange: 'from-orange-600 to-red-600',
    cyan: 'from-cyan-600 to-blue-600',
    purple: 'from-purple-600 to-pink-600',
    green: 'from-green-600 to-emerald-600'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -3 }}
      className={`relative overflow-hidden rounded-xl p-4 transition-all cursor-pointer ${
        unlocked 
          ? `bg-gradient-to-br ${colors[color]} shadow-lg shadow-${color}-500/20` 
          : 'bg-black/40 border border-white/10'
      }`}
    >
      {unlocked && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 text-2xl animate-bounce"
        >
          ✨
        </motion.div>
      )}
      
      <div className="flex items-start gap-3">
        <motion.div 
          animate={unlocked ? { rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl"
        >
          {icon}
        </motion.div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-white">{name}</h3>
            <span className="text-xs opacity-70">+{reward} XP</span>
          </div>
          <p className="text-xs text-gray-300 mt-1">{desc}</p>
          
          <div className="mt-3">
            <div className="flex justify-between text-xs mb-1">
              <span>PROGRESS</span>
              <span>{progress}/{target}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.8 }}
                className={`h-full rounded-full ${unlocked ? 'bg-white' : 'bg-gradient-to-r from-cyan-500 to-purple-500'}`}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Comp6_AchievementCard;