// pages/SkillsPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard';

const SkillsPage = ({ playerData, setPlayerData }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const upgradeSkill = (skillName) => {
    const skill = playerData.skills[skillName];
    if (skill.level >= skill.maxLevel || playerData.skillPoints < skill.cost) return;
    
    setPlayerData(prev => ({
      ...prev,
      skillPoints: prev.skillPoints - skill.cost,
      skills: {
        ...prev.skills,
        [skillName]: {
          ...prev.skills[skillName],
          level: prev.skills[skillName].level + 1,
          unlocked: true
        }
      }
    }));
  };
  
  const categories = ['all', 'combat', 'stealth', 'magic', 'utility'];
  const skillEntries = Object.entries(playerData.skills);
  
  const totalSkillLevels = skillEntries.reduce((sum, [, skill]) => sum + skill.level, 0);
  const maxSkillLevels = skillEntries.reduce((sum, [, skill]) => sum + skill.maxLevel, 0);
  const masteryProgress = (totalSkillLevels / maxSkillLevels) * 100;
  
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
            Skill Tree
          </h1>
          <p className="text-gray-500 text-sm">Master your abilities</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-purple-500/20 rounded-full px-4 py-2">
            <span className="text-purple-400 font-bold text-xl">{playerData.skillPoints}</span>
            <span className="text-gray-400 ml-1">Skill Points</span>
          </div>
          <div className="bg-cyan-500/20 rounded-full px-4 py-2">
            <span className="text-cyan-400 font-bold text-xl">{totalSkillLevels}</span>
            <span className="text-gray-400 ml-1">/{maxSkillLevels}</span>
          </div>
        </div>
      </motion.div>
      
      {/* Mastery Progress */}
      <div className="bg-white/5 rounded-xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span>SKILL MASTERY</span>
          <span>{Math.floor(masteryProgress)}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${masteryProgress}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
          />
        </div>
      </div>
      
      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg capitalize transition-all ${
              selectedCategory === cat 
                ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {skillEntries.map(([name, data], index) => (
          <SkillCard
            key={name}
            name={name}
            data={data}
            onUpgrade={upgradeSkill}
            skillPoints={playerData.skillPoints}
            index={index}
          />
        ))}
      </div>
      
      {/* Info Box */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-4 border border-cyan-500/20">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <h3 className="font-bold text-cyan-400">Skill Points Tips</h3>
            <p className="text-sm text-gray-400 mt-1">
              Earn skill points by leveling up! Each level gives you 2 skill points. 
              Upgrade skills strategically to maximize your combat effectiveness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;