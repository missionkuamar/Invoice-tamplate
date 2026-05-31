// pages/ProfilePage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaCamera, FaTrophy, FaCalendar, FaMapMarker } from 'react-icons/fa';

const ProfilePage = ({ playerData, setPlayerData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile');
    return saved ? JSON.parse(saved) : {
      name: 'Ghost_404',
      rank: 'Diamond',
      joinDate: '2024-01-15',
      location: 'Neon City',
      bio: 'Professional gamer | Streamer | Content Creator',
      avatar: '🎮'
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
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Player Profile
          </h1>
          <p className="text-gray-500 text-sm">Manage your gaming identity</p>
        </div>
        <button
          onClick={() => isEditing ? saveProfile() : setIsEditing(true)}
          className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg flex items-center gap-2"
        >
          <FaEdit /> {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </motion.div>
      
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Avatar Section */}
          <div className="text-center">
            <div className="relative inline-block">
              <div className="w-32 h-32 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center text-6xl">
                {profile.avatar}
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-black/80 p-2 rounded-full">
                  <FaCamera className="text-cyan-400" />
                </button>
              )}
            </div>
            {isEditing ? (
              <input 
                type="text"
                value={profile.avatar}
                onChange={(e) => setProfile({...profile, avatar: e.target.value})}
                className="mt-3 bg-white/10 rounded px-3 py-1 text-center"
                placeholder="Avatar emoji"
              />
            ) : (
              <div className="mt-3 px-3 py-1 bg-cyan-500/20 rounded-full inline-block">
                <span className="text-cyan-400 text-sm">Level {playerData.level}</span>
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
                className="text-2xl font-bold bg-white/10 rounded px-3 py-1 w-full"
              />
            ) : (
              <h2 className="text-2xl font-bold">{profile.name}</h2>
            )}
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <FaTrophy className="text-yellow-500" />
                <span className="text-gray-400">Rank:</span>
                {isEditing ? (
                  <select 
                    value={profile.rank}
                    onChange={(e) => setProfile({...profile, rank: e.target.value})}
                    className="bg-white/10 rounded px-2 py-1"
                  >
                    <option>Bronze</option>
                    <option>Silver</option>
                    <option>Gold</option>
                    <option>Platinum</option>
                    <option>Diamond</option>
                    <option>Master</option>
                    <option>Grandmaster</option>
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
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">💀</div>
          <div className="text-2xl font-bold text-red-400">{playerData.kills}</div>
          <div className="text-xs text-gray-500">Total Kills</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="text-2xl font-bold text-cyan-400">{kdRatio}</div>
          <div className="text-xs text-gray-500">K/D Ratio</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-2xl font-bold text-yellow-400">{playerData.wins}</div>
          <div className="text-xs text-gray-500">Total Wins</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">📈</div>
          <div className="text-2xl font-bold text-green-400">{winRate}%</div>
          <div className="text-xs text-gray-500">Win Rate</div>
        </div>
      </div>
      
      {/* Equipment / Loadout */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <h2 className="text-xl font-bold mb-4">⚔️ CURRENT LOADOUT</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-black/40 rounded-xl p-3 text-center">
            <div className="text-3xl mb-2">🔫</div>
            <div className="font-bold">Neon Striker</div>
            <div className="text-xs text-gray-500">Primary Weapon</div>
          </div>
          <div className="bg-black/40 rounded-xl p-3 text-center">
            <div className="text-3xl mb-2">🗡️</div>
            <div className="font-bold">Shadow Blade</div>
            <div className="text-xs text-gray-500">Melee Weapon</div>
          </div>
          <div className="bg-black/40 rounded-xl p-3 text-center">
            <div className="text-3xl mb-2">🛡️</div>
            <div className="font-bold">Phantom Shield</div>
            <div className="text-xs text-gray-500">Special Ability</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;