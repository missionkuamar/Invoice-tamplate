// src/pages/AIWorkflow.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Clock, TrendingUp, Edit2, Save, Zap, Brain, Image, Video, FileText, Mic, Palette, Rocket } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const AIWorkflow = () => {
  const { data, updateData } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editWorkflow, setEditWorkflow] = useState({ ...data.aiWorkflow });

  const handleSave = () => {
    updateData({ ...data, aiWorkflow: editWorkflow });
    setIsEditing(false);
  };

  const tools = [
    { name: 'ChatGPT-4', icon: Bot, color: 'bg-green-500', description: 'Script writing & ideation', stats: '28 scripts/week' },
    { name: 'Midjourney V6', icon: Image, color: 'bg-purple-500', description: 'Thumbnail generation', stats: '40 thumbnails/week' },
    { name: 'Runway Gen-2', icon: Video, color: 'bg-blue-500', description: 'AI video editing', stats: '32 videos/week' },
    { name: 'ElevenLabs', icon: Mic, color: 'bg-pink-500', description: 'Voiceover generation', stats: '15 voiceovers/week' },
    { name: 'CapCut AI', icon: Zap, color: 'bg-yellow-500', description: 'Auto-captions & effects', stats: '52 captions/week' },
    { name: 'DALL-E 3', icon: Palette, color: 'bg-indigo-500', description: 'Custom graphics', stats: '25 graphics/week' },
  ];

  const EditableMetric = ({ label, value, field, suffix = '' }) => (
    <div className="text-center">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      {isEditing ? (
        <input
          type="number"
          value={editWorkflow[field]}
          onChange={(e) => setEditWorkflow({ ...editWorkflow, [field]: parseInt(e.target.value) || 0 })}
          className="mt-1 text-2xl font-bold bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-center w-32 text-white"
        />
      ) : (
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{editWorkflow[field].toLocaleString()}{suffix}</p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                AI Workflow Studio
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Supercharge your content creation with AI</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white hover:shadow-lg transition"
        >
          {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          {isEditing ? 'Save Changes' : 'Edit Metrics'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
          <Rocket className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Weekly Content</p>
          <p className="text-3xl font-bold">{editWorkflow.weeklyContentGenerated}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
          <Clock className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Time Saved (hrs/week)</p>
          <p className="text-3xl font-bold">+{editWorkflow.timeSaved}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <FileText className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">AI Scripts Generated</p>
          <p className="text-3xl font-bold">{editWorkflow.aiScripts}</p>
        </div>
        <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-2xl p-6 text-white">
          <Video className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">AI-Edited Videos</p>
          <p className="text-3xl font-bold">{editWorkflow.aiEdited}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, idx) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-5 border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${tool.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{tool.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{tool.description}</p>
                  <p className="text-xs text-purple-400 mt-2">{tool.stats}</p>
                </div>
                <Sparkles className="w-4 h-4 text-yellow-500" />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">⚡ AI Content Pipeline</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: 1, title: 'Ideation', desc: 'ChatGPT generates 20+ hooks', color: 'from-blue-500 to-cyan-500' },
            { step: 2, title: 'Scripting', desc: 'AI optimizes for engagement', color: 'from-purple-500 to-pink-500' },
            { step: 3, title: 'Production', desc: 'AI-assisted filming & editing', color: 'from-orange-500 to-red-500' },
            { step: 4, title: 'Optimization', desc: 'AI captions & thumbnails', color: 'from-green-500 to-emerald-500' }
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <span className="text-white font-bold">{item.step}</span>
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-6 backdrop-blur-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">📈 AI Impact Dashboard</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">Content Production Speed</span>
              <span className="text-green-500">+230%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '78%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">Engagement Rate Improvement</span>
              <span className="text-green-500">+45%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '65%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">Time Saved per Video</span>
              <span className="text-green-500">67%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" style={{ width: '67%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIWorkflow;