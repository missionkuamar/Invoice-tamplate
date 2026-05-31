import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Eye, Heart, Share2, Calendar, Download, Filter, Award, Clock } from 'lucide-react';
import { Bar, Line, Radar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
import { ThemeContext } from '../contexts/ThemeContext';
import { mockData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const Analytics = () => {
  const { currentTheme, themes } = useContext(ThemeContext);
  const [timeRange, setTimeRange] = useState('week');
  const data = mockData;

  // Platform Comparison Chart
  const comparisonData = {
    labels: ['Instagram', 'YouTube', 'TikTok'],
    datasets: [
      {
        label: 'Engagement Rate (%)',
        data: [data.instagram.engagement, 3.2, data.tiktok.likes / data.tiktok.views * 100],
        backgroundColor: 'rgba(228, 64, 95, 0.6)',
        borderRadius: 10,
      },
      {
        label: 'Growth Rate (%)',
        data: [data.instagram.growth, data.youtube.growth, data.tiktok.growth],
        backgroundColor: 'rgba(147, 51, 234, 0.6)',
        borderRadius: 10,
      }
    ]
  };

  // Radar Chart Data
  const radarData = {
    labels: ['Content Quality', 'Engagement', 'Growth Rate', 'Consistency', 'Monetization', 'Brand Value'],
    datasets: [
      {
        label: 'Your Score',
        data: [95, 88, 92, 85, 78, 82],
        backgroundColor: 'rgba(147, 51, 234, 0.2)',
        borderColor: '#9333EA',
        borderWidth: 2,
        pointBackgroundColor: '#9333EA',
        pointBorderColor: '#fff',
        pointRadius: 6,
      }
    ]
  };

  // Weekly Trends
  const trendsData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Views (Millions)',
        data: [3.2, 4.1, 5.8, 7.2],
        borderColor: '#E4405F',
        backgroundColor: 'rgba(228, 64, 95, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Revenue (Thousands)',
        data: [2.5, 3.8, 5.2, 6.9],
        borderColor: '#22C55E',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 } },
      tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', padding: 10 }
    }
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } },
    plugins: { legend: { position: 'bottom' } }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400">Track your performance across all platforms</p>
        </div>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="year">Last Year</option>
          </select>
          <button className="px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Total Reach</span>
            <Eye className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">{(data.instagram.reach + data.youtube.views / 1000).toFixed(0)}K</p>
          <p className="text-green-500 text-xs mt-1">↑ 23.5% vs last month</p>
        </div>
        <div className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Avg Engagement</span>
            <Heart className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold">{(data.instagram.engagement + 3.2 + (data.tiktok.likes / data.tiktok.views * 100)) / 3}%</p>
          <p className="text-green-500 text-xs mt-1">↑ 5.2% vs last month</p>
        </div>
        <div className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Total Followers</span>
            <Users className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-bold">{(data.instagram.followers + data.youtube.subscribers + data.tiktok.followers).toLocaleString()}</p>
          <p className="text-green-500 text-xs mt-1">↑ 15.3% growth</p>
        </div>
        <div className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Viral Score</span>
            <Award className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold">92/100</p>
          <p className="text-green-500 text-xs mt-1">Top 5% Creator</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4">Platform Comparison</h3>
          <div className="h-80">
            <Bar data={comparisonData} options={chartOptions} />
          </div>
        </div>

        <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
          <h3 className="text-lg font-semibold mb-4">Performance Radar</h3>
          <div className="h-80">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
      </div>

      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-4">Monthly Trends</h3>
        <div className="h-80">
          <Line data={trendsData} options={chartOptions} />
        </div>
      </div>

      {/* AI Insights */}
      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          AI-Powered Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <p className="font-semibold">Instagram Reels are strongest</p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">3.2x more engagement than static posts</p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <p className="font-semibold">Best posting time: 7-9 PM EST</p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">+45% engagement during this window</p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="w-5 h-5 text-purple-600" />
              <p className="font-semibold">Your content is going viral</p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Share rate increased by 28% this week</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;