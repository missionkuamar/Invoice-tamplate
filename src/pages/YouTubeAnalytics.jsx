// src/pages/YouTubeAnalytics.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Youtube, Users, Eye, Clock, ThumbsUp, TrendingUp, Edit2, Save } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StatsCard from '../components/StatsCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const YouTubeAnalytics = () => {
  const { data, updateYoutube } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...data.youtube });

  const handleSave = () => {
    updateYoutube(editData);
    setIsEditing(false);
  };

  const monthlyData = [
    { month: 'Oct', views: 320000, subscribers: 1200, watchTime: 8500 },
    { month: 'Nov', views: 410000, subscribers: 1800, watchTime: 11200 },
    { month: 'Dec', views: 560000, subscribers: 2400, watchTime: 15800 },
    { month: 'Jan', views: 780000, subscribers: 3200, watchTime: 22400 },
    { month: 'Feb', views: 890000, subscribers: 3800, watchTime: 26700 },
    { month: 'Mar', views: 1050000, subscribers: 4500, watchTime: 31500 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-red-600">
              <Youtube className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                YouTube Analytics
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Monitor your YouTube channel performance</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 rounded-xl text-white hover:shadow-lg transition"
        >
          {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          {isEditing ? 'Save Changes' : 'Edit Metrics'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Subscribers" value={editData.subscribers} icon={Users} change={editData.growth} color="from-red-500 to-red-600" />
        <StatsCard title="Total Views" value={editData.views} icon={Eye} change={18.5} color="from-red-600 to-red-700" />
        <StatsCard title="Watch Time (hrs)" value={editData.watchTime} icon={Clock} change={22.3} color="from-red-700 to-red-800" />
        <StatsCard title="Avg View Duration" value={editData.avgViewDuration} icon={Clock} change={5.2} color="from-orange-500 to-red-500" suffix="s" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Views Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="views" stroke="#FF0000" fill="#FF0000" fillOpacity={0.3} name="Views" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Subscriber Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="subscribers" stroke="#FF0000" strokeWidth={2} name="Subscribers" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <ThumbsUp className="w-4 h-4 text-blue-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Likes/Dislikes Ratio</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">97.3%</p>
          <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '97.3%' }} />
          </div>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Click-Through Rate</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">7.2%</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Above channel average</p>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-purple-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">New vs Returning</h3>
          </div>
          <div className="flex justify-between mt-2">
            <div>
              <p className="text-sm text-gray-500">New</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">68%</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Returning</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">32%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Performing Videos</h3>
        <div className="space-y-3">
          {data.reels.filter(r => r.platform === 'youtube').slice(0, 3).map((video, idx) => (
            <div key={video.id} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-500">#{idx + 1}</span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{video.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{video.views.toLocaleString()} views</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-500">{Math.floor(video.likes / video.views * 100)}% likes</p>
                <p className="text-sm text-gray-500">{video.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YouTubeAnalytics;