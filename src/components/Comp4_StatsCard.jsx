// components/Comp4_StatsCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Comp4_StatsCard = ({ icon, label, value, color, delay }) => {
  const colors = {
    cyan: 'from-cyan-600 to-cyan-800',
    purple: 'from-purple-600 to-purple-800',
    red: 'from-red-600 to-red-800',
    green: 'from-green-600 to-green-800',
    yellow: 'from-yellow-600 to-orange-600',
    blue: 'from-blue-600 to-blue-800',
    pink: 'from-pink-600 to-rose-600',
    orange: 'from-orange-600 to-red-600'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ y: -5, scale: 1.05, rotateX: 5 }}
      className={`bg-gradient-to-br ${colors[color]} rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all cursor-pointer transform-gpu`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="flex justify-between items-start">
        <motion.span 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay }}
          className="text-3xl"
        >
          {icon}
        </motion.span>
        <span className="text-xs opacity-70 font-mono">{label}</span>
      </div>
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.2, type: 'spring' }}
        className="text-3xl font-bold mt-3"
      >
        {value}
      </motion.div>
    </motion.div>
  );
};

export default Comp4_StatsCard;