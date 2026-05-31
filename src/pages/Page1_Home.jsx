// pages/Page1_Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaGamepad, FaTrophy, FaUsers, FaRocket, FaShieldAlt, FaBrain } from 'react-icons/fa';

const Page1_Home = ({ playerData }) => {
  const features = [
    { icon: <FaGamepad />, title: '3D Gaming Hub', desc: 'Immersive 3D experience', color: 'cyan' },
    { icon: <FaTrophy />, title: 'Achievements', desc: '100+ rewards to unlock', color: 'yellow' },
    { icon: <FaUsers />, title: 'Multiplayer', desc: 'Compete worldwide', color: 'purple' },
    { icon: <FaRocket />, title: 'Fast Gameplay', desc: 'Zero lag experience', color: 'pink' },
  ];
  
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900/30 to-purple-900/30 p-8 md:p-12"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e')] bg-cover bg-center opacity-5" />
        <div className="relative z-10 text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block p-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl mb-4"
          >
            <FaGamepad className="text-5xl text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            CYBERVERSE
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Enter the ultimate gaming universe with 3D graphics, real-time combat, and competitive leaderboards
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/dashboard">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-lg flex items-center gap-2 shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Start Playing <FaArrowRight />
              </motion.button>
            </Link>
            <Link to="/skills">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 rounded-xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                View Skills
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
      
      {/* Stats Preview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: '🎮', label: 'LEVEL', value: playerData.level, color: 'cyan' },
          { icon: '💀', label: 'KILLS', value: playerData.kills, color: 'red' },
          { icon: '🏆', label: 'WINS', value: playerData.wins, color: 'yellow' },
          { icon: '⚡', label: 'SP', value: playerData.skillPoints, color: 'purple' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className={`bg-gradient-to-br from-${stat.color}-500/20 to-purple-500/20 rounded-xl p-4 text-center border border-${stat.color}-500/30`}
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
      
      {/* Features Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`bg-gradient-to-br from-${feature.color}-500/10 to-transparent backdrop-blur-sm rounded-xl p-6 text-center border border-${feature.color}-500/20`}
          >
            <div className={`text-4xl text-${feature.color}-400 mb-3`}>{feature.icon}</div>
            <h3 className="font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-xs text-gray-500">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
      
      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl p-8 text-center border border-cyan-500/20"
      >
        <h2 className="text-2xl font-bold mb-2">Ready to Level Up?</h2>
        <p className="text-gray-400 mb-4">Join thousands of players in the ultimate gaming experience</p>
        <Link to="/dashboard">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg font-bold"
          >
            Get Started Now
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Page1_Home;