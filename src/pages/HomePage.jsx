import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Users, Video, Brain, Handshake, ArrowRight, Zap, Star, Shield } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';

const HomePage = () => {
  const { currentTheme, themes } = useContext(ThemeContext);

  const features = [
    { icon: TrendingUp, title: 'Real-time Analytics', desc: 'Track your growth across all platforms' },
    { icon: Video, title: 'Viral Reels Showcase', desc: 'Display your best performing content' },
    { icon: Brain, title: 'AI Workflow', desc: 'Supercharge content creation with AI' },
    { icon: Handshake, title: 'Brand Collaborations', desc: 'Manage partnerships & earnings' },
  ];

  const stats = [
    { value: '247K', label: 'Instagram Followers', growth: '+12.5%' },
    { value: '189K', label: 'YouTube Subs', growth: '+8.3%' },
    { value: '312K', label: 'TikTok Fans', growth: '+25.6%' },
    { value: '$26K', label: 'Total Earnings', growth: '+45%' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-card rounded-2xl p-12 text-center bg-gradient-to-r ${themes[currentTheme].primary}`}
      >
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="inline-block">
          <Sparkles className="w-16 h-16 text-white mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Creator Portfolio</h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Showcase your social media success with powerful analytics, viral content, and AI-powered insights.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/dashboard" className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2">
            Go to Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/analytics" className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition">
            View Analytics
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card}`}
          >
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{stat.label}</p>
            <p className="text-green-500 text-sm mt-2">{stat.growth}</p>
          </motion.div>
        ))}
      </div>

      {/* Features */}
      <div>
        <h2 className="text-2xl font-bold text-center mb-8">Powerful Features for Creators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card} hover:shadow-xl transition`}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${themes[currentTheme].primary} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`glass-card rounded-2xl p-8 text-center ${themes[currentTheme].card}`}
      >
        <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Ready to Level Up Your Creator Game?</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Join thousands of creators using CreatorPro to grow their audience.</p>
        <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition">
          Get Started <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
};

export default HomePage;