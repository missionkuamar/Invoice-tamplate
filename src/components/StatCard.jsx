// components/StatCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon, label, value, color, delay }) => {
  const colors = {
    cyan: 'from-cyan-600 to-cyan-800',
    purple: 'from-purple-600 to-purple-800',
    red: 'from-red-600 to-red-800',
    green: 'from-green-600 to-green-800',
    yellow: 'from-yellow-600 to-orange-600',
    blue: 'from-blue-600 to-blue-800'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-gradient-to-br ${colors[color]} rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all cursor-pointer`}
    >
      <div className="flex justify-between items-start">
        <span className="text-3xl">{icon}</span>
        <span className="text-xs opacity-70">{label}</span>
      </div>
      <div className="text-3xl font-bold mt-3">{value}</div>
    </motion.div>
  );
};

export default StatCard;