// pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaGamepad, FaTrophy, FaUsers, FaRocket } from 'react-icons/fa';

const HomePage = ({ playerData }) => {
  const features = [
    { icon: <FaGamepad />, title: 'Advanced Skills', desc: 'Master unique abilities' },
    { icon: <FaTrophy />, title: 'Achievements', desc: 'Unlock rewards' },
    { icon: <FaUsers />, title: 'Leaderboard', desc: 'Compete globally' },
    { icon: <FaRocket />, title: '3D Radar', desc: 'Real-time tracking' }
  ];
  
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/30 to-purple-900/30 p-8 md:p-12"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl mb-4"
          >
            <FaGamepad className="text-4xl text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            GAMING PORTFOLIO
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Track your gaming journey, unlock achievements, master skills and compete with players worldwide
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/dashboard">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold flex items-center gap-2"
              >
                Start Gaming <FaArrowRight />
              </motion.button>
            </Link>
            <Link to="/skills">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white/10 rounded-lg font-bold hover:bg-white/20 transition-all"
              >
                View Skills
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
      
      {/* Stats Preview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🎮</div>
          <div className="text-2xl font-bold text-cyan-400">{playerData.level}</div>
          <div className="text-xs text-gray-500">Current Level</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">💀</div>
          <div className="text-2xl font-bold text-red-400">{playerData.kills}</div>
          <div className="text-xs text-gray-500">Total Kills</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-2xl font-bold text-yellow-400">{playerData.wins}</div>
          <div className="text-xs text-gray-500">Total Wins</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-2xl font-bold text-purple-400">{playerData.skillPoints}</div>
          <div className="text-xs text-gray-500">Skill Points</div>
        </div>
      </div>
      
      {/* Features Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10"
          >
            <div className="text-4xl text-cyan-400 mb-3">{feature.icon}</div>
            <h3 className="font-bold text-white mb-1">{feature.title}</h3>
            <p className="text-xs text-gray-500">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;