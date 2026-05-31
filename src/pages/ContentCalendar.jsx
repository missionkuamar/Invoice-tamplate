// src/pages/ContentCalendar.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, CheckCircle, Circle, Edit2, Save, Trash2, Plus, Instagram, Youtube, Music } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const ContentCalendar = () => {
  const { data, addToCalendar, updateCalendarItem } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newItem, setNewItem] = useState({
    title: '',
    platform: 'instagram',
    date: new Date().toISOString().split('T')[0],
    status: 'scheduled',
    time: '12:00'
  });

  const handleAddItem = () => {
    if (!newItem.title.trim()) return;
    addToCalendar({ ...newItem, id: Date.now() });
    setShowAddModal(false);
    resetForm();
  };

  const handleEditItem = (item) => {
    setEditingId(item.id);
    setNewItem(item);
  };

  const handleSaveEdit = () => {
    updateCalendarItem(editingId, newItem);
    setEditingId(null);
    resetForm();
  };

  const resetForm = () => {
    setNewItem({
      title: '',
      platform: 'instagram',
      date: new Date().toISOString().split('T')[0],
      status: 'scheduled',
      time: '12:00'
    });
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'published': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'scheduled': return <Clock className="w-4 h-4 text-yellow-500" />;
      default: return <Circle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'published': return 'Published';
      case 'scheduled': return 'Scheduled';
      default: return 'Draft';
    }
  };

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />;
      case 'youtube': return <Youtube className="w-4 h-4 text-red-500" />;
      case 'tiktok': return <Music className="w-4 h-4 text-black dark:text-white" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const scheduledCount = data.contentCalendar.filter(i => i.status === 'scheduled').length;
  const publishedCount = data.contentCalendar.filter(i => i.status === 'published').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Content Calendar
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Plan and schedule your content</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl text-white hover:shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          Schedule Content
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-6 text-white">
          <Calendar className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Total Scheduled</p>
          <p className="text-3xl font-bold">{scheduledCount}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
          <CheckCircle className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Published</p>
          <p className="text-3xl font-bold">{publishedCount}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
          <Clock className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Upcoming This Week</p>
          <p className="text-3xl font-bold">{data.contentCalendar.filter(i => i.status === 'scheduled').length}</p>
        </div>
      </div>

      <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 dark:border-gray-700/50">
        <div className="divide-y divide-gray-700/50">
          {data.contentCalendar.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No content scheduled yet</p>
              <button onClick={() => setShowAddModal(true)} className="mt-3 text-purple-500 hover:text-purple-400">Schedule your first content →</button>
            </div>
          ) : (
            data.contentCalendar.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 hover:bg-gray-800/30 transition"
              >
                {editingId === item.id ? (
                  <div className="flex flex-wrap gap-3 items-center">
                    <input 
                      value={newItem.title} 
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} 
                      className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                      placeholder="Content title"
                    />
                    <select 
                      value={newItem.platform} 
                      onChange={(e) => setNewItem({ ...newItem, platform: e.target.value })} 
                      className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-orange-500 outline-none"
                    >
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                      <option value="tiktok">TikTok</option>
                    </select>
                    <select 
                      value={newItem.status} 
                      onChange={(e) => setNewItem({ ...newItem, status: e.target.value })} 
                      className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-orange-500 outline-none"
                    >
                      <option value="draft">Draft</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="published">Published</option>
                    </select>
                    <input 
                      type="date" 
                      value={newItem.date} 
                      onChange={(e) => setNewItem({ ...newItem, date: e.target.value })} 
                      className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                    />
                    <input 
                      type="time" 
                      value={newItem.time} 
                      onChange={(e) => setNewItem({ ...newItem, time: e.target.value })} 
                      className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                    />
                    <button onClick={handleSaveEdit} className="p-2 bg-green-600 rounded-lg hover:bg-green-700 transition">
                      <Save className="w-4 h-4 text-white" />
                    </button>
                    <button onClick={() => setEditingId(null)} className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition">
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      {getStatusIcon(item.status)}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white truncate">{item.title}</p>
                        <div className="flex items-center gap-3 mt-1 flex-wrap">
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            {getPlatformIcon(item.platform)} {item.platform}
                          </span>
                          <span className="text-sm text-gray-500">{item.date} at {item.time}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            item.status === 'published' ? 'bg-green-500/20 text-green-400' :
                            item.status === 'scheduled' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {getStatusText(item.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditItem(item)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition">
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>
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
              <h3 className="text-xl font-bold text-white mb-4">Schedule Content</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Content Title" 
                  value={newItem.title} 
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} 
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                />
                <select 
                  value={newItem.platform} 
                  onChange={(e) => setNewItem({ ...newItem, platform: e.target.value })} 
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                </select>
                <select 
                  value={newItem.status} 
                  onChange={(e) => setNewItem({ ...newItem, status: e.target.value })} 
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="date" 
                    value={newItem.date} 
                    onChange={(e) => setNewItem({ ...newItem, date: e.target.value })} 
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                  />
                  <input 
                    type="time" 
                    value={newItem.time} 
                    onChange={(e) => setNewItem({ ...newItem, time: e.target.value })} 
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-orange-500 outline-none" 
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={handleAddItem} 
                  className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 py-2 rounded-xl text-white font-semibold hover:shadow-lg transition"
                >
                  Schedule
                </button>
                <button 
                  onClick={() => setShowAddModal(false)} 
                  className="flex-1 bg-gray-800 py-2 rounded-xl text-gray-400 font-semibold hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContentCalendar;