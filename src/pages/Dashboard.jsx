// src/pages/Dashboard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Eye, Heart, TrendingUp, Video, DollarSign, Calendar, Brain } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StatsCard from '../components/StatsCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { data } = useData();

  const weeklyData = [
    { day: 'Mon', views: 45000, engagement: 3200 },
    { day: 'Tue', views: 52000, engagement: 3800 },
    { day: 'Wed', views: 48000, engagement: 3500 },
    { day: 'Thu', views: 61000, engagement: 4300 },
    { day: 'Fri', views: 78000, engagement: 5600 },
    { day: 'Sat', views: 92000, engagement: 6800 },
    { day: 'Sun', views: 84000, engagement: 6100 },
  ];

  const platformData = [
    { name: 'Instagram', value: data.instagram.followers, color: '#E4405F' },
    { name: 'YouTube', value: data.youtube.subscribers, color: '#FF0000' },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back! Your content is performing great.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Instagram Followers" value={data.instagram.followers} icon={Users} change={data.instagram.growth} color="from-pink-500 to-pink-600" />
        <StatsCard title="YouTube Subscribers" value={data.youtube.subscribers} icon={Users} change={data.youtube.growth} color="from-red-500 to-red-600" />
        <StatsCard title="Total Reach" value={data.instagram.reach} icon={Eye} change={8.2} color="from-blue-500 to-blue-600" />
        <StatsCard title="Engagement Rate" value={data.instagram.engagement} icon={Heart} change={1.5} color="from-green-500 to-green-600" suffix="%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Weekly Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="views" stroke="#E4405F" strokeWidth={2} name="Views" />
              <Line type="monotone" dataKey="engagement" stroke="#FF0000" strokeWidth={2} name="Engagement" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Audience Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={platformData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label>
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            {platformData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}: {item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Video className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Top Reel</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{data.reels[0]?.views.toLocaleString()} views</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{data.reels[0]?.title}</p>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <DollarSign className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Total Earnings</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">${data.collaborations.reduce((sum, c) => sum + c.earnings, 0).toLocaleString()}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">From {data.collaborations.length} campaigns</p>
        </div>
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Brain className="w-5 h-5 text-cyan-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">AI Efficiency</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{data.aiWorkflow.timeSaved} hrs/week</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Time saved using AI</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;