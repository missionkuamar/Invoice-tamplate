// pages/Skills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Rocket, Brain, Star } from 'lucide-react';

const skillsList = [
  { id: 1, name: 'CYBER SLASH', icon: Zap, desc: '+25% Melee Damage', level: 2, maxLevel: 5, cost: 1 },
  { id: 2, name: 'NEON SHIELD', icon: Shield, desc: '+20% Shield Capacity', level: 1, maxLevel: 5, cost: 1 },
  { id: 3, name: 'QUANTUM DASH', icon: Rocket, desc: '-15% Dash Cooldown', level: 3, maxLevel: 5, cost: 1 },
  { id: 4, name: 'HACKER PRO', icon: Brain, desc: '+30% Hack Speed', level: 0, maxLevel: 5, cost: 1 },
];

const Skills = ({ playerData, setPlayerData }) => {
  const [skills, setSkills] = React.useState(skillsList);

  const upgradeSkill = (id) => {
    const skill = skills.find(s => s.id === id);
    if (skill.level >= skill.maxLevel || playerData.skillPoints < skill.cost) return;

    setSkills(prev => prev.map(s => 
      s.id === id ? { ...s, level: s.level + 1 } : s
    ));
    setPlayerData(prev => ({
      ...prev,
      skillPoints: prev.skillPoints - skill.cost
    }));
  };

  const totalLevels = skills.reduce((sum, s) => sum + s.level, 0);
  const maxLevels = skills.reduce((sum, s) => sum + s.maxLevel, 0);
  const mastery = (totalLevels / maxLevels) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          SKILL MATRIX
        </h1>
        <p className="text-gray-500">Upgrade your abilities</p>
      </div>

      {/* Skill Points & Mastery */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="glass-premium rounded-xl p-6 text-center">
          <Star className="text-purple-400 mx-auto mb-2" size={32} />
          <div className="text-4xl font-bold text-purple-400">{playerData.skillPoints}</div>
          <div className="text-sm text-gray-500">SKILL POINTS AVAILABLE</div>
        </div>
        <div className="glass-premium rounded-xl p-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">SKILL MASTERY</span>
            <span className="text-cyan-400">{Math.floor(mastery)}%</span>
          </div>
          <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${mastery}%` }}
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
            />
          </div>
          <div className="text-center text-xs text-gray-500 mt-3">
            {totalLevels} / {maxLevels} Levels Completed
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          const isMaxed = skill.level >= skill.maxLevel;
          const canUpgrade = !isMaxed && playerData.skillPoints >= skill.cost;
          
          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-premium rounded-xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                    <Icon className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{skill.name}</h3>
                    <p className="text-sm text-gray-500">{skill.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-400">{skill.level}</div>
                  <div className="text-xs text-gray-500">/{skill.maxLevel}</div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(skill.maxLevel)].map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      idx < skill.level ? 'bg-gradient-to-r from-cyan-500 to-purple-500' : 'bg-gray-800'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => upgradeSkill(skill.id)}
                disabled={!canUpgrade && !isMaxed}
                className={`w-full py-3 rounded-xl font-bold transition-all ${
                  canUpgrade
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 hover:scale-105'
                    : isMaxed
                      ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                      : 'bg-gray-800/50 text-gray-600 cursor-not-allowed'
                }`}
              >
                {isMaxed ? '✨ MAXED OUT' : canUpgrade ? `UPGRADE (${skill.cost} SP)` : `NEED ${skill.cost} SP`}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Tip Card */}
      <div className="mt-8 glass-premium rounded-xl p-6 border-l-4 border-cyan-500">
        <p className="text-sm text-gray-400">
          💡 <span className="text-cyan-400">Pro Tip:</span> Each level up gives you 2 Skill Points. 
          Invest wisely to maximize your combat effectiveness!
        </p>
      </div>
    </div>
  );
};

export default Skills;