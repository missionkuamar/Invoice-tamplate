// src/pages/AudienceInsights.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, Clock, MapPin, TrendingUp, BarChart3 } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const AudienceInsights = () => {
  const { data } = useData();
  const insights = data.audienceInsights;

  const COLORS = ['#E4405F', '#FF0000', '#FFD700', '#00C853', '#2196F3'];

  const hourlyData = insights.peakHours.map((hour, idx) => ({
    hour: `${hour}:00`,
    activity: [45, 52, 68, 85, 94, 78][idx % 6]
  }));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Audience Insights
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Understand your audience demographics and behavior</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white">
          <Globe className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Top Country</p>
          <p className="text-3xl font-bold">{insights.topCountries[0]?.country}</p>
          <p className="text-sm opacity-80 mt-1">{insights.topCountries[0]?.percentage}% of audience</p>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
          <Users className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Largest Age Group</p>
          <p className="text-3xl font-bold">{insights.ageGroups[0]?.group}</p>
          <p className="text-sm opacity-80 mt-1">{insights.ageGroups[0]?.percentage}% of audience</p>
        </div>
        <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-2xl p-6 text-white">
          <BarChart3 className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Gender Split</p>
          <p className="text-3xl font-bold">{insights.gender.female}% / {insights.gender.male}%</p>
          <p className="text-sm opacity-80 mt-1">Female / Male</p>
        </div>
        <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-2xl p-6 text-white">
          <Clock className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Peak Hour</p>
          <p className="text-3xl font-bold">{insights.peakHours[insights.peakHours.length - 1]}:00</p>
          <p className="text-sm opacity-80 mt-1">Highest engagement</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">🌍 Top Countries</h3>
          <div className="space-y-3">
            {insights.topCountries.map((country, idx) => (
              <div key={country.country}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{country.country}</span>
                  <span className="text-gray-900 dark:text-white font-semibold">{country.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full" style={{ width: `${country.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">👥 Age Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={insights.ageGroups} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="percentage" label>
                {insights.ageGroups.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {insights.ageGroups.map((group, idx) => (
              <div key={group.group} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-sm text-gray-600 dark:text-gray-400">{group.group}: {group.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">⚧ Gender Demographics</h3>
          <div className="flex justify-center items-center h-64">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#374151" strokeWidth="10" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="#EC4899" strokeWidth="10" strokeDasharray={`${insights.gender.female * 2.83} ${360 - insights.gender.female * 2.83}`} strokeDashoffset="0" transform="rotate(-90 50 50)" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="#3B82F6" strokeWidth="10" strokeDasharray={`${insights.gender.male * 2.83} ${360 - insights.gender.male * 2.83}`} strokeDashoffset={`-${insights.gender.female * 2.83}`} transform="rotate(-90 50 50)" />
                <text x="50" y="45" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{insights.gender.female}%</text>
                <text x="50" y="65" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">{insights.gender.male}%</text>
              </svg>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Female {insights.gender.female}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Male {insights.gender.male}%</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">⏰ Peak Activity Hours</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="hour" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="activity" fill="#8B5CF6" name="Activity Level" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
            Best time to post: <span className="text-purple-400 font-semibold">9:00 PM</span> - highest audience engagement
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl p-6 backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">💡 Audience Insights Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-2">
            <TrendingUp className="w-5 h-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Fastest Growing Segment</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">18-24 age group (+15% this month)</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Emerging Market</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">India showing +28% growth</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="w-5 h-5 text-purple-500 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Content Recommendation</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Post Reels between 7-9 PM for max reach</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudienceInsights;