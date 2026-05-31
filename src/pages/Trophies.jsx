// pages/Trophies.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Flame, Crown, Star, Zap } from 'lucide-react';

const achievements = [
  { id: 1, name: 'FIRST BLOOD', desc: 'Get your first elimination', icon: Target, target: 1, progress: 0, reward: 50, color: 'red', unlocked: false },
  { id: 2, name: 'HEADHUNTER', desc: 'Score 10 headshots', icon: Zap, target: 10, progress: 0, reward: 100, color: 'yellow', unlocked: false },
  { id: 3, name: 'UNSTOPPABLE', desc: 'Get 5 eliminations', icon: Flame, target: 5, progress: 0, reward: 150, color: 'orange', unlocked: false },
  { id: 4, name: 'VETERAN', desc: 'Reach 25 total kills', icon: Star, target: 25, progress: 0, reward: 200, color: 'cyan', unlocked: false },
  { id: 5, name: 'LEGENDARY', desc: 'Reach Level 10', icon: Crown, target: 10, progress: 0, reward: 500, color: 'purple', unlocked: false },
];

const Trophies = ({ playerData }) => {
  const [achievementsList, setAchievementsList] = React.useState(achievements);

  React.useEffect(() => {
    const updated = achievementsList.map(ach => {
      let progress = ach.progress;
      let unlocked = ach.unlocked;
      
      switch(ach.id) {
        case 1: progress = Math.min(playerData.kills, 1); break;
        case 2: progress = Math.min(playerData.headshots || 0, 10); break;
        case 3: progress = Math.min(playerData.kills, 5); break;
        case 4: progress = Math.min(playerData.kills, 25); break;
        case 5: progress = Math.min(playerData.level, 10); break;
        default: break;
      }
      
      unlocked = progress >= ach.target;
      return { ...ach, progress, unlocked };
    });
    setAchievementsList(updated);
  }, [playerData]);

  const unlockedCount = achievementsList.filter(a => a.unlocked).length;
  const completion = (unlockedCount / achievementsList.length) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          TROPHY CASE
        </h1>
        <p className="text-gray-500">Unlock achievements and earn rewards</p>
      </div>

      {/* Completion */}
      <div className="glass-premium rounded-xl p-6 mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">ACHIEVEMENT COMPLETION</span>
          <span className="text-yellow-400">{Math.floor(completion)}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completion}%` }}
            className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
          />
        </div>
        <div className="text-center text-sm text-gray-500 mt-3">
          {unlockedCount} / {achievementsList.length} UNLOCKED
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {achievementsList.map((ach, i) => {
          const Icon = ach.icon;
          const percentage = (ach.progress / ach.target) * 100;
          
          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`glass-premium rounded-xl p-5 transition-all ${
                ach.unlocked ? 'border-yellow-500/50 bg-yellow-500/5' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  ach.unlocked ? 'bg-yellow-500/20' : 'bg-white/5'
                }`}>
                  <Icon className={ach.unlocked ? 'text-yellow-500' : 'text-gray-500'} size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`font-bold ${ach.unlocked ? 'text-yellow-500' : 'text-white'}`}>
                        {ach.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{ach.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-green-400">+{ach.reward} XP</span>
                      {ach.unlocked && <div className="text-xs text-yellow-500 mt-1">✓ UNLOCKED</div>}
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">PROGRESS</span>
                      <span className={ach.unlocked ? 'text-yellow-500' : 'text-cyan-400'}>
                        {ach.progress}/{ach.target}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        className={`h-full rounded-full ${
                          ach.unlocked ? 'bg-yellow-500' : 'bg-gradient-to-r from-cyan-500 to-purple-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Reward Info */}
      <div className="mt-8 glass-premium rounded-xl p-6 border-l-4 border-green-500">
        <p className="text-sm text-gray-400">
          🎁 <span className="text-green-400">Reward System:</span> Each unlocked achievement gives bonus XP. 
          Complete all to become a true legend!
        </p>
      </div>
    </div>
  );
};

export default Trophies;