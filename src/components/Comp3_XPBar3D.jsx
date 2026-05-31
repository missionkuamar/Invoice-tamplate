// components/Comp3_XPBar3D.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Comp3_XPBar3D = ({ currentXP, requiredXP, level, totalXP }) => {
  const percentage = (currentXP / requiredXP) * 100;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      <div className="flex justify-between text-sm mb-2">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 font-mono">XP PROGRESS</span>
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 font-mono font-bold"
          >
            Level {level}
          </motion.span>
        </div>
        <span className="text-gray-400 font-mono">{currentXP} / {requiredXP} XP</span>
      </div>
      
      <div className="relative h-5 bg-gray-900 rounded-full overflow-hidden shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
        >
          <div className="absolute inset-0 bg-white/30 animate-pulse" />
          <div className="absolute top-0 right-0 h-full w-20 bg-white/20 skew-x-[-20deg] animate-shimmer" />
        </motion.div>
        
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-all duration-500"
          style={{ background: `linear-gradient(90deg, rgba(0,255,255,0.5) ${percentage}%, transparent ${percentage}%)` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-600 mt-2">
        <span className="flex items-center gap-1">🏆 Total XP: {totalXP}</span>
        <span className="flex items-center gap-1">🎯 Next: {requiredXP - currentXP} XP</span>
      </div>
    </motion.div>
  );
};

export default Comp3_XPBar3D;