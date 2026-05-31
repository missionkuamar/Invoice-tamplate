import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Heart, Share2, MessageCircle, TrendingUp, Plus, X, Filter, Eye } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { mockData } from '../data/mockData';
import toast from 'react-hot-toast';

const ReelsGallery = () => {
  const { currentTheme, themes } = useContext(ThemeContext);
  const [reels, setReels] = useState(mockData.reels);
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [newReel, setNewReel] = useState({ title: '', views: 0, likes: 0, platform: 'instagram' });

  const filteredReels = filter === 'all' ? reels : reels.filter(r => r.platform === filter);
  const totalViews = reels.reduce((sum, r) => sum + r.views, 0);

  const handleAddReel = () => {
    const reel = { ...newReel, id: Date.now(), comments: 0, shares: 0, thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/400/600` };
    setReels([reel, ...reels]);
    setShowModal(false);
    toast.success('Reel added successfully!');
  };

  const handleDeleteReel = (id) => {
    setReels(reels.filter(r => r.id !== id));
    toast.success('Reel deleted');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">🎬 Viral Reels Showcase</h2>
          <p className="text-gray-500 dark:text-gray-400">Your most engaging short-form content</p>
        </div>
        <div className="flex gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="youtube">YouTube</option>
            <option value="tiktok">TikTok</option>
          </select>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg flex items-center gap-2 hover:shadow-lg transition"
          >
            <Plus className="w-4 h-4" />
            Add Reel
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{reels.length}</p>
          <p className="text-sm text-gray-500">Total Reels</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{totalViews.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Total Views</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{(totalViews / reels.length / 1000).toFixed(0)}K</p>
          <p className="text-sm text-gray-500">Avg Views/Reel</p>
        </div>
        <div className={`glass-card rounded-xl p-4 text-center ${themes[currentTheme].card}`}>
          <p className="text-2xl font-bold">{Math.floor((reels.filter(r => r.views > 500000).length / reels.length) * 100)}%</p>
          <p className="text-sm text-gray-500">Viral Rate</p>
        </div>
      </div>

      {/* Reels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredReels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img src={reel.thumbnail} alt={reel.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-12 h-12 text-white" />
                </div>
                <button
                  onClick={() => handleDeleteReel(reel.id)}
                  className="absolute top-2 right-2 bg-black/50 rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white">
                  {reel.platform === 'instagram' ? '📸 Instagram' : reel.platform === 'youtube' ? '▶️ YouTube' : '🎵 TikTok'}
                </div>
                <div className="absolute top-2 left-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full px-2 py-1 text-xs text-white">
                  🔥 Viral
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2">{reel.title}</h3>
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {reel.views.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-red-500" /> {reel.likes.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Share2 className="w-3 h-3 text-blue-500" /> {reel.shares?.toLocaleString() || 0}</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 px-2 py-1 rounded-full">
                    Engagement: {((reel.likes / reel.views) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold mb-4">Add New Viral Reel</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Reel Title"
                  value={newReel.title}
                  onChange={(e) => setNewReel({ ...newReel, title: e.target.value })}
                  className="w-full px-3 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-900"
                />
                <input
                  type="number"
                  placeholder="Views"
                  value={newReel.views}
                  onChange={(e) => setNewReel({ ...newReel, views: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-900"
                />
                <input
                  type="number"
                  placeholder="Likes"
                  value={newReel.likes}
                  onChange={(e) => setNewReel({ ...newReel, likes: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-900"
                />
                <select
                  value={newReel.platform}
                  onChange={(e) => setNewReel({ ...newReel, platform: e.target.value })}
                  className="w-full px-3 py-2 border dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-900"
                >
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddReel} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg hover:shadow-lg">Add Reel</button>
                <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 dark:border-gray-700 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReelsGallery;