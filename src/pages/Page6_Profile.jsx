// pages/Page6_Profile.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaCamera, FaTrophy, FaCalendar, FaMapMarker, FaMedal } from 'react-icons/fa';

const Page6_Profile = ({ playerData, setPlayerData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile');
    return saved ? JSON.parse(saved) : {
      name: 'CyberGhost',
      rank: 'Diamond I',
      joinDate: '2024-01-15',
      location: 'Neon City',
      bio: 'Professional gamer | Streamer | Content Creator',
      avatar: '👻'
    };
  });
  
  const saveProfile = () => {
    localStorage.setItem('profile', JSON.stringify(profile));
    setIsEditing(false);
  };
  
  const kdRatio = playerData.deaths === 0 ? playerData.kills : (playerData.kills / playerData.deaths).toFixed(2);
  const winRate = playerData.kills === 0 ? 0 : ((playerData.wins / playerData.kills) * 100).toFixed(1);
  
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
            Player Profile
          </h1>
          <p className="text-gray-500 text-sm">Manage your gaming identity</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => isEditing ? saveProfile() : setIsEditing(true)}
          className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg flex items-center gap-2"
        >
          <FaEdit /> {isEditing ? 'Save Profile' : 'Edit Profile'}
        </motion.button>
      </motion.div>
      
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Avatar Section */}
          <div className="text-center">
            <div className="relative inline-block">
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="w-32 h-32 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center text-6xl shadow-xl"
              >
                {profile.avatar}
              </motion.div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-black/80 p-2 rounded-full border border-cyan-500">
                  <FaCamera className="text-cyan-400" />
                </button>
              )}
            </div>
            {isEditing ? (
              <input 
                type="text"
                value={profile.avatar}
                onChange={(e) => setProfile({...profile, avatar: e.target.value})}
                className="mt-3 bg-white/10 rounded px-3 py-1 text-center w-full"
                placeholder="Avatar emoji"
              />
            ) : (
              <div className="mt-3 px-3 py-1 bg-cyan-500/20 rounded-full inline-block border border-cyan-500/30">
                <span className="text-cyan-400 text-sm font-mono">LVL {playerData.level}</span>
              </div>
            )}
          </div>
          
          {/* Info Section */}
          <div className="flex-1 space-y-4">
            {isEditing ? (
              <input 
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                className="text-2xl md:text-3xl font-bold bg-white/10 rounded px-3 py-1 w-full"
              />
            ) : (
              <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {profile.name}
              </h2>
            )}
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <FaMedal className="text-yellow-500" />
                <span className="text-gray-400">Rank:</span>
                {isEditing ? (
                  <select 
                    value={profile.rank}
                    onChange={(e) => setProfile({...profile, rank: e.target.value})}
                    className="bg-white/10 rounded px-2 py-1"
                  >
                    <option>Bronze III</option><option>Silver I</option><option>Gold III</option>
                    <option>Platinum I</option><option>Diamond I</option><option>Master</option>
                  </select>
                ) : (
                  <span className="text-cyan-400">{profile.rank}</span>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <FaCalendar className="text-gray-400" />
                <span className="text-gray-400">Joined:</span>
                <span>{profile.joinDate}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FaMapMarker className="text-gray-400" />
                <span className="text-gray-400">Location:</span>
                {isEditing ? (
                  <input 
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                    className="bg-white/10 rounded px-2 py-1"
                  />
                ) : (
                  <span>{profile.location}</span>
                )}
              </div>
            </div>
            
            {isEditing ? (
              <textarea 
                value={profile.bio}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                className="w-full bg-white/10 rounded p-2 mt-2"
                rows="2"
              />
            ) : (
              <p className="text-gray-400">{profile.bio}</p>
            )}
          </div>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { icon: '💀', label: 'KILLS', value: playerData.kills, color: 'red' },
          { icon: '📊', label: 'K/D', value: kdRatio, color: 'cyan' },
          { icon: '🏆', label: 'WINS', value: playerData.wins, color: 'yellow' },
          { icon: '📈', label: 'WIN RATE', value: `${winRate}%`, color: 'green' },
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
      
      {/* Equipment */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>⚔️</span> CURRENT LOADOUT
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: '🔫', name: 'Neon Striker', type: 'Primary Weapon', color: 'cyan' },
            { icon: '🗡️', name: 'Shadow Blade', type: 'Melee Weapon', color: 'purple' },
            { icon: '🛡️', name: 'Phantom Shield', type: 'Special Ability', color: 'pink' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`bg-${item.color}-500/10 rounded-xl p-4 text-center border border-${item.color}-500/30`}
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className="font-bold">{item.name}</div>
              <div className="text-xs text-gray-400">{item.type}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page6_Profile;