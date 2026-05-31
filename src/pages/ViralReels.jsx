// src/pages/ViralReels.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Play, Heart, Share2, MessageCircle, TrendingUp, Plus, X, Instagram, Youtube, Music } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const ViralReels = () => {
  const { data, addReel, deleteReel } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReel, setNewReel] = useState({
    title: '',
    thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=600&fit=crop',
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    platform: 'instagram',
    date: new Date().toISOString().split('T')[0]
  });

  const handleAddReel = () => {
    addReel({ ...newReel, id: Date.now() });
    setShowAddModal(false);
    setNewReel({
      title: '',
      thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=600&fit=crop',
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      platform: 'instagram',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'instagram': return <Instagram className="w-3 h-3" />;
      case 'youtube': return <Youtube className="w-3 h-3" />;
      case 'tiktok': return <Music className="w-3 h-3" />;
      default: return <Video className="w-3 h-3" />;
    }
  };

  const getPlatformColor = (platform) => {
    switch(platform) {
      case 'instagram': return 'from-pink-500 to-purple-500';
      case 'youtube': return 'from-red-500 to-red-600';
      case 'tiktok': return 'from-black to-gray-800';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const totalViews = data.reels.reduce((sum, reel) => sum + reel.views, 0);
  const viralReels = data.reels.filter(r => r.views > 1000000).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Viral Reels Showcase
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Your most engaging short-form content</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white hover:shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          Add New Reel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
          <p className="text-sm opacity-90">Total Reel Views</p>
          <p className="text-3xl font-bold">{totalViews.toLocaleString()}</p>
          <TrendingUp className="w-5 h-5 mt-2 opacity-80" />
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
          <p className="text-sm opacity-90">Viral Reels (1M+ views)</p>
          <p className="text-3xl font-bold">{viralReels}</p>
          <p className="text-sm opacity-80 mt-2">Top {Math.round(viralReels / data.reels.length * 100)}% performer</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
          <p className="text-sm opacity-90">Avg. Engagement Rate</p>
          <p className="text-3xl font-bold">8.4%</p>
          <p className="text-sm opacity-80 mt-2">+2.1% vs industry avg</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {data.reels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img src={reel.thumbnail} alt={reel.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getPlatformColor(reel.platform)} text-white flex items-center gap-1`}>
                    {getPlatformIcon(reel.platform)}
                    {reel.platform}
                  </span>
                </div>
                <button
                  onClick={() => deleteReel(reel.id)}
                  className="absolute top-3 right-3 bg-black/50 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">{reel.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span>{reel.views.toLocaleString()} views</span>
                  <span>{reel.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1 text-sm"><Heart className="w-3 h-3 text-red-500" /> {reel.likes.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-sm"><MessageCircle className="w-3 h-3 text-blue-500" /> {reel.comments}</span>
                    <span className="flex items-center gap-1 text-sm"><Share2 className="w-3 h-3 text-green-500" /> {reel.shares.toLocaleString()}</span>
                  </div>
                  <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-1 rounded-full">
                    Viral {Math.floor(reel.views / 100000)}%
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-gray-900 rounded-2xl max-w-md w-full p-6 border border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-white mb-4">Add New Viral Reel</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Reel Title"
                  value={newReel.title}
                  onChange={(e) => setNewReel({ ...newReel, title: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <input
                  type="url"
                  placeholder="Thumbnail URL"
                  value={newReel.thumbnail}
                  onChange={(e) => setNewReel({ ...newReel, thumbnail: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Views"
                    value={newReel.views}
                    onChange={(e) => setNewReel({ ...newReel, views: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Likes"
                    value={newReel.likes}
                    onChange={(e) => setNewReel({ ...newReel, likes: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Comments"
                    value={newReel.comments}
                    onChange={(e) => setNewReel({ ...newReel, comments: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Shares"
                    value={newReel.shares}
                    onChange={(e) => setNewReel({ ...newReel, shares: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>
                <select
                  value={newReel.platform}
                  onChange={(e) => setNewReel({ ...newReel, platform: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                </select>
                <input
                  type="date"
                  value={newReel.date}
                  onChange={(e) => setNewReel({ ...newReel, date: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddReel} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 py-2 rounded-xl text-white font-semibold">Add Reel</button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-800 py-2 rounded-xl text-gray-400 font-semibold hover:bg-gray-700">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ViralReels;