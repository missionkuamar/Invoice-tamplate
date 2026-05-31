// components/XPBar.jsx
import React from 'react';
import { motion } from 'framer-motion';

const XPBar = ({ currentXP, requiredXP, level, totalXP }) => {
  const percentage = (currentXP / requiredXP) * 100;
  
  return (
    <div className="relative">
      <div className="flex justify-between text-sm mb-2">
        <div className="flex items-center gap-2">
          <span className="text-gray-400">EXPERIENCE POINTS</span>
          <span className="text-cyan-400 font-mono font-bold">Level {level}</span>
        </div>
        <span className="text-gray-400">{currentXP} / {requiredXP} XP</span>
      </div>
      
      <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </motion.div>
        
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-50"
          style={{ background: `linear-gradient(90deg, rgba(0,255,255,0.5) ${percentage}%, transparent ${percentage}%)` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-600 mt-2">
        <span>🏆 Total XP: {totalXP}</span>
        <span>🎯 Next Level: {requiredXP - currentXP} XP needed</span>
      </div>
    </div>
  );
};

export default XPBar;