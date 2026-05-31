import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  ArcElement,
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import { Users, Eye, Heart, TrendingUp, DollarSign, Zap, Target, Award } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { mockData } from '../data/mockData';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const { currentTheme, themes } = useContext(ThemeContext);
  const data = mockData;

  // Weekly Performance Chart Data
  const weeklyChartData = {
    labels: data.weeklyData.map(d => d.day),
    datasets: [
      {
        label: 'Views',
        data: data.weeklyData.map(d => d.views),
        borderColor: '#E4405F',
        backgroundColor: 'rgba(228, 64, 95, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#E4405F',
        pointBorderColor: '#fff',
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Engagement',
        data: data.weeklyData.map(d => d.engagement),
        borderColor: '#FF0000',
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FF0000',
        pointBorderColor: '#fff',
        pointRadius: 6,
        pointHoverRadius: 8,
      }
    ]
  };

  // Revenue Chart Data
  const revenueChartData = {
    labels: data.weeklyData.map(d => d.day),
    datasets: [
      {
        label: 'Revenue ($)',
        data: data.weeklyData.map(d => d.revenue),
        backgroundColor: 'rgba(147, 51, 234, 0.5)',
        borderColor: '#9333EA',
        borderWidth: 2,
        borderRadius: 10,
        barPercentage: 0.6,
      }
    ]
  };

  // Audience Distribution Data
  const audienceData = {
    labels: ['Instagram', 'YouTube', 'TikTok'],
    datasets: [
      {
        data: [data.instagram.followers, data.youtube.subscribers, data.tiktok.followers],
        backgroundColor: ['#E4405F', '#FF0000', '#000000'],
        borderWidth: 0,
        borderRadius: 10,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 12 },
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            let value = context.raw;
            if (label.includes('Revenue')) {
              return `${label}: $${value.toLocaleString()}`;
            }
            return `${label}: ${value.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { callback: (value) => value.toLocaleString() }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 15, font: { size: 12 } }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value.toLocaleString()} (${percentage}%)`;
          }
        }
      }
    }
  };

  const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`glass-card rounded-xl p-6 shadow-lg ${themes[currentTheme].card}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{title}</p>
          <h3 className="text-2xl font-bold">{value.toLocaleString()}</h3>
          {change && (
            <p className="text-green-500 text-sm mt-2 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{change}%
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-r ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-card rounded-2xl p-8 bg-gradient-to-r ${themes[currentTheme].primary} text-white`}
      >
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Creator! ✨</h1>
            <p className="opacity-90">Your content is performing better than ever. Keep crushing it!</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Top 3% Creator
            </span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Instagram Followers" 
          value={data.instagram.followers} 
          change={data.instagram.growth} 
          icon={Users} 
          color="from-pink-500 to-pink-600" 
        />
        <StatCard 
          title="YouTube Subscribers" 
          value={data.youtube.subscribers} 
          change={data.youtube.growth} 
          icon={Users} 
          color="from-red-500 to-red-600" 
        />
        <StatCard 
          title="TikTok Followers" 
          value={data.tiktok.followers} 
          change={data.tiktok.growth} 
          icon={Users} 
          color="from-gray-700 to-gray-900" 
        />
        <StatCard 
          title="Total Reach" 
          value={data.instagram.reach + data.youtube.views} 
          icon={Eye} 
          color="from-blue-500 to-blue-600" 
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Weekly Performance
          </h3>
          <div className="h-80">
            <Line data={weeklyChartData} options={chartOptions} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            Revenue Overview
          </h3>
          <div className="h-80">
            <Bar data={revenueChartData} options={chartOptions} />
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Audience Distribution
          </h3>
          <div className="h-72">
            <Pie data={audienceData} options={pieOptions} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-600" />
            Top Performing Content
          </h3>
          <div className="space-y-3">
            {data.reels.slice(0, 5).map((reel, index) => (
              <div key={reel.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-purple-600">#{index + 1}</span>
                  <div>
                    <p className="font-medium line-clamp-1">{reel.title}</p>
                    <p className="text-sm text-gray-500">{reel.views.toLocaleString()} views</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-sm">{reel.likes.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{data.instagram.engagement}%</p>
          <p className="text-xs text-gray-500">Engagement Rate</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{data.youtube.watchTime.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Watch Hours</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{data.aiWorkflow.weeklyContent}</p>
          <p className="text-xs text-gray-500">AI Content/Week</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">${data.collaborations.reduce((s, c) => s + c.earnings, 0).toLocaleString()}</p>
          <p className="text-xs text-gray-500">Total Earnings</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;