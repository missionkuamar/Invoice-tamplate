// components/SkillCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaShieldAlt, FaDragon, FaBrain } from 'react-icons/fa';

const skillIcons = {
  'Blade Master': <FaBolt />,
  'Shadow Step': <FaShieldAlt />,
  'Dragon Rage': <FaDragon />,
  'Arcane Wisdom': <FaBrain />
};

const skillDescs = {
  'Blade Master': 'Sword damage +25% per level',
  'Shadow Step': 'Dodge chance +15% per level',
  'Dragon Rage': 'Critical damage +30% per level',
  'Arcane Wisdom': 'Cooldown reduction -10% per level'
};

const SkillCard = ({ name, data, onUpgrade, skillPoints, index }) => {
  const { level, maxLevel, cost } = data;
  const isMaxed = level >= maxLevel;
  const canUpgrade = !isMaxed && skillPoints >= cost;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-cyan-500/50 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="text-cyan-400 text-2xl">
            {skillIcons[name]}
          </div>
          <div>
            <h3 className="font-bold text-white">{name}</h3>
            <p className="text-xs text-gray-500">{skillDescs[name]}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-yellow-400">Lv.{level}</div>
          <div className="text-xs text-gray-500">/{maxLevel}</div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="flex gap-1 mb-4">
        {[...Array(maxLevel)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: index * 0.1 + i * 0.05 }}
            className={`h-2 flex-1 rounded-full transition-all ${
              i < level ? 'bg-gradient-to-r from-cyan-500 to-purple-500' : 'bg-gray-800'
            }`}
          />
        ))}
      </div>
      
      <button
        onClick={() => onUpgrade(name)}
        disabled={!canUpgrade && !isMaxed}
        className={`w-full py-2 rounded-lg font-bold text-sm transition-all ${
          canUpgrade 
            ? 'bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 transform hover:scale-105' 
            : isMaxed 
              ? 'bg-gray-800 text-gray-600 cursor-not-allowed' 
              : 'bg-gray-800/50 text-gray-600 cursor-not-allowed'
        }`}
      >
        {isMaxed ? '✨ MAXED' : canUpgrade ? `UPGRADE (${cost} SP)` : `NEED ${cost} SP`}
      </button>
    </motion.div>
  );
};

export default SkillCard;