// pages/Leaderboard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Medal, ArrowUp, ArrowDown, Search, Filter } from 'lucide-react';

const leaderboardData = [
  { rank: 1, name: 'NEXUS_ELITE', level: 42, kills: 2847, wins: 156, kd: 2.47, avatar: '👑', region: 'Global', trend: 'up' },
  { rank: 2, name: 'PHANTOM_X', level: 38, kills: 2156, wins: 128, kd: 2.21, avatar: '👻', region: 'Global', trend: 'up' },
  { rank: 3, name: 'DRAGON_BORN', level: 35, kills: 1892, wins: 98, kd: 2.05, avatar: '🐉', region: 'Asia', trend: 'down' },
  { rank: 4, name: 'STEALTH_OPS', level: 32, kills: 1567, wins: 87, kd: 1.89, avatar: '🥷', region: 'Asia', trend: 'up' },
  { rank: 5, name: 'CYBER_GHOST', level: 30, kills: 1345, wins: 76, kd: 1.76, avatar: '💀', region: 'Europe', trend: 'down' },
  { rank: 6, name: 'RAZOR_EDGE', level: 28, kills: 1234, wins: 68, kd: 1.68, avatar: '🔪', region: 'America', trend: 'up' },
  { rank: 7, name: 'NOVA_STRIKE', level: 26, kills: 1123, wins: 59, kd: 1.59, avatar: '⭐', region: 'Europe', trend: 'down' },
  { rank: 8, name: 'QUANTUM_GAMER', level: 24, kills: 987, wins: 52, kd: 1.48, avatar: '⚡', region: 'America', trend: 'up' },
];

const Leaderboard = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const regions = ['all', 'global', 'asia', 'europe', 'america'];
  
  const filteredData = leaderboardData.filter(p => {
    if (filter !== 'all' && p.region.toLowerCase() !== filter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          GLOBAL LEADERBOARD
        </h1>
        <p className="text-gray-500">Top players worldwide</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {/* 2nd */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-center">
          <div className="relative inline-block">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-3xl">
              {leaderboardData[1].avatar}
            </div>
            <div className="absolute -top-2 -right-2 bg-gray-400 rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
          </div>
          <div className="font-bold mt-2">{leaderboardData[1].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[1].level}</div>
          <div className="text-yellow-400 text-sm">🥈 {leaderboardData[1].kd} K/D</div>
        </motion.div>

        {/* 1st */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} className="text-center -mt-4">
          <div className="relative inline-block">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-4xl ring-4 ring-yellow-500/50">
              {leaderboardData[0].avatar}
            </div>
            <div className="absolute -top-3 -right-2 bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center">
              <Crown size={20} />
            </div>
          </div>
          <div className="font-bold text-xl mt-2">{leaderboardData[0].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[0].level}</div>
          <div className="text-yellow-400">🥇 {leaderboardData[0].kd} K/D</div>
        </motion.div>

        {/* 3rd */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center">
          <div className="relative inline-block">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-3xl">
              {leaderboardData[2].avatar}
            </div>
            <div className="absolute -top-2 -right-2 bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
          </div>
          <div className="font-bold mt-2">{leaderboardData[2].name}</div>
          <div className="text-sm text-gray-400">Level {leaderboardData[2].level}</div>
          <div className="text-yellow-400 text-sm">🥉 {leaderboardData[2].kd} K/D</div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex gap-2">
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setFilter(region)}
              className={`px-4 py-2 rounded-lg capitalize transition-all ${
                filter === region ? 'bg-gradient-to-r from-cyan-600 to-purple-600' : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
        <div className="flex-1 max-w-xs ml-auto">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 rounded-lg pl-10 pr-4 py-2 border border-white/10 focus:border-cyan-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="glass-premium rounded-xl overflow-hidden">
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
              {filteredData.map((player, i) => (
                <motion.tr
                  key={player.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {player.rank === 1 && <Crown size={14} className="text-yellow-500" />}
                      <span className="font-bold">#{player.rank}</span>
                      {player.trend === 'up' ? <ArrowUp size={12} className="text-green-500" /> : <ArrowDown size={12} className="text-red-500" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
                        {player.avatar}
                      </div>
                      <span className="font-medium">{player.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-cyan-400">{player.level}</td>
                  <td className="px-6 py-4">{player.kills.toLocaleString()}</td>
                  <td className="px-6 py-4">{player.wins}</td>
                  <td className="px-6 py-4 font-bold text-yellow-400">{player.kd}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-white/10 rounded-full text-xs">{player.region}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Your Rank */}
      <div className="mt-6 glass-premium rounded-xl p-4 border-l-4 border-cyan-500">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
              👾
            </div>
            <div>
              <div className="text-xs text-gray-500">YOUR RANK</div>
              <div className="text-xl font-bold text-cyan-400">#247</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Next Rank: Top 200</div>
            <div className="text-xs text-cyan-400">47 kills needed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;