// pages/Page7_Leaderboard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCrown, FaMedal, FaUser, FaTrophy, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const leaderboardData = [
  { rank: 1, name: 'ShadowMaster', level: 42, kills: 2847, wins: 156, kd: 2.47, avatar: '👑', region: 'Global', trend: 'up' },
  { rank: 2, name: 'NeonKnight', level: 38, kills: 2156, wins: 128, kd: 2.21, avatar: '⚔️', region: 'Global', trend: 'up' },
  { rank: 3, name: 'PhantomX', level: 35, kills: 1892, wins: 98, kd: 2.05, avatar: '👻', region: 'Global', trend: 'down' },
  { rank: 4, name: 'DragonBorn', level: 32, kills: 1567, wins: 87, kd: 1.89, avatar: '🐉', region: 'Asia', trend: 'up' },
  { rank: 5, name: 'StealthOps', level: 30, kills: 1345, wins: 76, kd: 1.76, avatar: '🥷', region: 'Europe', trend: 'down' },
  { rank: 6, name: 'CyberGhost', level: 28, kills: 1234, wins: 68, kd: 1.68, avatar: '💀', region: 'America', trend: 'up' },
  { rank: 7, name: 'RazorEdge', level: 26, kills: 1123, wins: 59, kd: 1.59, avatar: '🔪', region: 'Asia', trend: 'down' },
  { rank: 8, name: 'QuantumGamer', level: 24, kills: 987, wins: 52, kd: 1.48, avatar: '⚡', region: 'Europe', trend: 'up' },
];

const Page7_Leaderboard = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rank');
  
  const filteredData = leaderboardData.filter(p => filter === 'all' ? true : p.region.toLowerCase() === filter);
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === 'rank') return a.rank - b.rank;
    if (sortBy === 'kills') return b.kills - a.kills;
    if (sortBy === 'kd') return b.kd - a.kd;
    return 0;
  });
  
  const regions = ['all', 'global', 'asia', 'europe', 'america'];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Leaderboard
          </h1>
          <p className="text-gray-500 text-sm">Top players worldwide</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-500/20 rounded-full px-4 py-2 border border-yellow-500/30">
          <FaTrophy className="text-yellow-500" />
          <span className="text-sm font-mono">Season 1</span>
        </div>
      </motion.div>
      
      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* 2nd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <div className="relative">
            <motion.div 
              whileHover={{ y: -5 }}
              className="w-20 h-20 mx-auto bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-4xl mb-2 shadow-lg"
            >
              {leaderboardData[1].avatar}
            </motion.div>
            <div className="absolute -top-2 -right-2 bg-gray-400 rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg">
              2
            </div>
          </div>
          <div className="font-bold">{leaderboardData[1].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[1].level}</div>
          <div className="text-yellow-400 text-sm">🥈 {leaderboardData[1].kd} K/D</div>
        </motion.div>
        
        {/* 1st Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
          className="text-center -mt-4"
        >
          <div className="relative">
            <motion.div 
              whileHover={{ y: -5 }}
              className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-5xl mb-2 ring-4 ring-yellow-500/50 shadow-xl"
            >
              {leaderboardData[0].avatar}
            </motion.div>
            <div className="absolute -top-3 -right-2 bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg shadow-lg">
              <FaCrown />
            </div>
          </div>
          <div className="font-bold text-xl">{leaderboardData[0].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[0].level}</div>
          <div className="text-yellow-400">🥇 {leaderboardData[0].kd} K/D</div>
        </motion.div>
        
        {/* 3rd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="relative">
            <motion.div 
              whileHover={{ y: -5 }}
              className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-4xl mb-2 shadow-lg"
            >
              {leaderboardData[2].avatar}
            </motion.div>
            <div className="absolute -top-2 -right-2 bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg">
              3
            </div>
          </div>
          <div className="font-bold">{leaderboardData[2].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[2].level}</div>
          <div className="text-yellow-400 text-sm">🥉 {leaderboardData[2].kd} K/D</div>
        </motion.div>
      </div>
      
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2">
          {regions.map(region => (
            <motion.button
              key={region}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFilter(region)}
              className={`px-4 py-2 rounded-lg capitalize transition-all ${
                filter === region 
                  ? 'bg-gradient-to-r from-cyan-600 to-purple-600' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {region}
            </motion.button>
          ))}
        </div>
        
        <div className="flex gap-2 ml-auto">
          {['rank', 'kills', 'kd'].map(sort => (
            <button
              key={sort}
              onClick={() => setSortBy(sort)}
              className={`px-4 py-2 rounded-lg capitalize transition-all ${sortBy === sort ? 'bg-cyan-600' : 'bg-white/5'}`}
            >
              By {sort}
            </button>
          ))}
        </div>
      </div>
      
      {/* Leaderboard Table */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold">RANK</th>
                <th className="px-6 py-4 text-left text-sm font-bold">PLAYER</th>
                <th className="px-6 py-4 text-left text-sm font-bold">LEVEL</th>
                <th className="px-6 py-4 text-left text-sm font-bold">KILLS</th>
                <th className="px-6 py-4 text-left text-sm font-bold">WINS</th>
                <th className="px-6 py-4 text-left text-sm font-bold">K/D</th>
                <th className="px-6 py-4 text-left text-sm font-bold">REGION</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((player, index) => (
                <motion.tr
                  key={player.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-all cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {player.rank === 1 && <FaCrown className="text-yellow-500" />}
                      {player.rank === 2 && <FaMedal className="text-gray-400" />}
                      {player.rank === 3 && <FaMedal className="text-orange-500" />}
                      <span className="font-bold">#{player.rank}</span>
                      {player.trend === 'up' ? 
                        <FaArrowUp className="text-green-500 text-xs" /> : 
                        <FaArrowDown className="text-red-500 text-xs" />
                      }
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center shadow">
                        {player.avatar}
                      </div>
                      <span className="font-bold">{player.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-cyan-400">{player.level}</td>
                  <td className="px-6 py-4">{player.kills.toLocaleString()}</td>
                  <td className="px-6 py-4">{player.wins}</td>
                  <td className="px-6 py-4 font-bold text-yellow-400">{player.kd}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-white/10 rounded-full text-xs">
                      {player.region}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Your Rank Card */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-4 border border-cyan-500/20"
      >
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <FaUser className="text-cyan-400 text-2xl" />
            <div>
              <div className="text-sm text-gray-400">YOUR RANK</div>
              <div className="font-bold text-2xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                #247
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Next Rank: Top 200</div>
            <div className="text-xs text-cyan-400">47 kills needed</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Page7_Leaderboard;