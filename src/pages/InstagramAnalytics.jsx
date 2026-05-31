// src/pages/InstagramAnalytics.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Users, Eye, Heart, Share2, Bookmark, TrendingUp, Edit2, Save } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StatsCard from '../components/StatsCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const InstagramAnalytics = () => {
  const { data, updateInstagram } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...data.instagram });

  const handleSave = () => {
    updateInstagram(editData);
    setIsEditing(false);
  };

  const dailyData = [
    { date: 'Mon', reach: 125000, engagement: 5800, likes: 4200 },
    { date: 'Tue', reach: 142000, engagement: 6200, likes: 4500 },
    { date: 'Wed', reach: 138000, engagement: 5900, likes: 4300 },
    { date: 'Thu', reach: 156000, engagement: 7100, likes: 5100 },
    { date: 'Fri', reach: 189000, engagement: 8900, likes: 6700 },
    { date: 'Sat', reach: 234000, engagement: 11200, likes: 8400 },
    { date: 'Sun', reach: 210000, engagement: 9800, likes: 7200 },
  ];

  const EditableMetric = ({ label, value, field, suffix = '' }) => (
    <div className="text-center">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      {isEditing ? (
        <input
          type="number"
          value={editData[field]}
          onChange={(e) => setEditData({ ...editData, [field]: parseInt(e.target.value) || 0 })}
          className="mt-1 text-2xl font-bold bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-center w-32"
        />
      ) : (
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{editData[field].toLocaleString()}{suffix}</p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-yellow-500 to-pink-500">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-pink-500 bg-clip-text text-transparent">
                Instagram Analytics
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Track your Instagram performance metrics</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white hover:shadow-lg transition"
        >
          {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          {isEditing ? 'Save Changes' : 'Edit Metrics'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Followers" value={editData.followers} icon={Users} change={editData.growth} color="from-pink-500 to-pink-600" />
        <StatsCard title="Engagement Rate" value={editData.engagement} icon={Heart} change={1.2} color="from-red-500 to-red-600" suffix="%" />
        <StatsCard title="Reach (30d)" value={editData.reach} icon={Eye} change={15.3} color="from-blue-500 to-blue-600" />
        <StatsCard title="Profile Visits" value={editData.profileVisits} icon={Users} change={8.7} color="from-green-500 to-green-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-red-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Total Likes (30d)</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{(editData.followers * 0.15).toLocaleString()}</p>
          <p className="text-sm text-green-500 mt-1">+8.2% vs last month</p>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Share2 className="w-4 h-4 text-blue-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Total Shares</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{data.instagram.shares?.toLocaleString() || '15,600'}</p>
          <p className="text-sm text-green-500 mt-1">+12.4% vs last month</p>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="w-4 h-4 text-purple-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Total Saves</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{data.instagram.saves?.toLocaleString() || '23,400'}</p>
          <p className="text-sm text-green-500 mt-1">+18.3% vs last month</p>
        </div>
      </div>

      <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Daily Performance</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="reach" fill="#E4405F" name="Reach" />
            <Bar dataKey="engagement" fill="#FF0000" name="Engagement" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Best Posting Times</h3>
          <div className="space-y-3">
            {['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM', '9:00 PM'].map((time, idx) => (
              <div key={time} className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">{time}</span>
                <div className="flex-1 mx-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" style={{ width: `${[65, 72, 58, 89, 94][idx]}%` }} />
                </div>
                <span className="text-sm text-gray-900 dark:text-white font-semibold">{['65%', '72%', '58%', '89%', '94%'][idx]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Top Hashtags</h3>
          <div className="flex flex-wrap gap-2">
            {['#creator', '#socialmedia', '#viral', '#trending', '#instagramtips', '#contentcreator', '#reelsinstagram', '#explorepage'].map(tag => (
              <span key={tag} className="px-3 py-1.5 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramAnalytics;