// pages/Profile.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Edit2, Trophy, Calendar, MapPin, Star, Shield, Target } from 'lucide-react';

const Profile = ({ playerData }) => {
  const [profile, setProfile] = useState({
    name: playerData.name,
    joinDate: '2024-01-15',
    location: 'Neon City',
    bio: 'Professional gamer | Competitive player | Content creator',
    favoriteGame: 'Nexus Arena'
  });

  const kd = playerData.deaths === 0 ? playerData.kills : (playerData.kills / playerData.deaths).toFixed(2);
  const winRate = ((playerData.wins / playerData.kills) * 100).toFixed(1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          PLAYER PROFILE
        </h1>
        <p className="text-gray-500">Your gaming identity</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Avatar & Basic Info */}
        <div className="lg:col-span-1">
          <div className="glass-premium rounded-xl p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-32 h-32 mx-auto bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center text-6xl mb-4"
            >
              {playerData.avatar || '👾'}
            </motion.div>
            <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
            <div className="inline-flex items-center gap-1 mt-2 bg-cyan-500/10 px-3 py-1 rounded-full">
              <Star size={14} className="text-yellow-500" />
              <span className="text-sm text-cyan-400">Rank: {playerData.rank}</span>
            </div>
            <p className="text-sm text-gray-500 mt-3">{profile.bio}</p>
            <button className="mt-4 w-full py-2 bg-white/5 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Edit2 size={14} /> EDIT PROFILE
            </button>
          </div>

          {/* Details */}
          <div className="glass-premium rounded-xl p-6 mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-cyan-400" />
              <span className="text-sm text-gray-400">Joined:</span>
              <span className="text-sm text-white">{profile.joinDate}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-cyan-400" />
              <span className="text-sm text-gray-400">Location:</span>
              <span className="text-sm text-white">{profile.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <Trophy size={16} className="text-cyan-400" />
              <span className="text-sm text-gray-400">Main Game:</span>
              <span className="text-sm text-white">{profile.favoriteGame}</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="lg:col-span-2">
          {/* Performance Stats */}
          <div className="glass-premium rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Shield size={20} className="text-cyan-400" />
              PERFORMANCE STATS
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Target, label: 'KILLS', value: playerData.kills, color: 'red' },
                { icon: Shield, label: 'DEATHS', value: playerData.deaths, color: 'gray' },
                { icon: Target, label: 'K/D RATIO', value: kd, color: 'cyan' },
                { icon: Trophy, label: 'WIN RATE', value: `${winRate}%`, color: 'green' },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-3 bg-white/5 rounded-lg"
                  >
                    <Icon className={`text-${stat.color}-400 mx-auto mb-2`} size={24} />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Rank Progression */}
          <div className="glass-premium rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Trophy size={20} className="text-cyan-400" />
              RANK PROGRESSION
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Current Rank</span>
                  <span className="text-cyan-400">DIAMOND I</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="w-[68%] h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Next Rank Progress</span>
                  <span className="text-yellow-400">1,234 / 5,000 RP</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="w-[24%] h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Season Stats */}
          <div className="glass-premium rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Star size={20} className="text-cyan-400" />
              SEASON 1 STATS
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-gray-400">Games Played</span>
                <span className="text-white font-bold">{playerData.kills + playerData.deaths}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-gray-400">Win Streak</span>
                <span className="text-green-400 font-bold">3</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-gray-400">Best Kill Streak</span>
                <span className="text-cyan-400 font-bold">12</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-gray-400">Accuracy</span>
                <span className="text-yellow-400 font-bold">67%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;