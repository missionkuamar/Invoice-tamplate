import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, TrendingUp, Clock, Zap, Brain, Image, Video, FileText, Mic, Wand2 } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { mockData } from '../data/mockData';

const AIWorkflow = () => {
  const { currentTheme, themes } = useContext(ThemeContext);
  const [workflow, setWorkflow] = useState(mockData.aiWorkflow);

  const tools = [
    { name: 'ChatGPT-4', icon: Bot, color: 'bg-green-100 text-green-600', description: 'Script writing & ideation', efficiency: '+45%' },
    { name: 'Midjourney V6', icon: Image, color: 'bg-purple-100 text-purple-600', description: 'Thumbnail generation', efficiency: '+60%' },
    { name: 'Runway Gen-2', icon: Video, color: 'bg-blue-100 text-blue-600', description: 'AI video editing', efficiency: '+70%' },
    { name: 'CapCut AI', icon: Zap, color: 'bg-yellow-100 text-yellow-600', description: 'Auto-captions & effects', efficiency: '+50%' },
    { name: 'ElevenLabs', icon: Mic, color: 'bg-red-100 text-red-600', description: 'Voice cloning & dubbing', efficiency: '+40%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">🤖 AI Content Workflow</h2>
        <p className="text-gray-500 dark:text-gray-400">Supercharge your content creation with AI</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card}`}>
          <Bot className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <p className="text-3xl font-bold">{workflow.tools.length}</p>
          <p className="text-sm text-gray-500">AI Tools Used</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card}`}>
          <FileText className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <p className="text-3xl font-bold">{workflow.aiScripts}</p>
          <p className="text-sm text-gray-500">AI Scripts Generated</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card}`}>
          <Video className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <p className="text-3xl font-bold">{workflow.aiEdited}</p>
          <p className="text-sm text-gray-500">AI-Edited Videos</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-6 text-center ${themes[currentTheme].card}`}>
          <Clock className="w-8 h-8 text-orange-600 mx-auto mb-3" />
          <p className="text-3xl font-bold">+{workflow.timeSaved}</p>
          <p className="text-sm text-gray-500">Hours Saved/Week</p>
        </motion.div>
      </div>

      {/* Tools Grid */}
      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          AI Tools in Your Workflow
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
              >
                <div className={`p-2 rounded-lg ${tool.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="font-semibold">{tool.name}</p>
                    <span className="text-xs text-green-600">{tool.efficiency}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{tool.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Workflow Pipeline */}
      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-6">⚡ Your AI Content Pipeline</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: 1, title: 'Ideation', desc: 'Generate 20+ hooks', color: 'blue', icon: Sparkles },
            { step: 2, title: 'Scripting', desc: 'AI optimizes for engagement', color: 'purple', icon: FileText },
            { step: 3, title: 'Production', desc: 'AI-assisted editing', color: 'green', icon: Video },
            { step: 4, title: 'Optimization', desc: 'AI captions & thumbnails', color: 'orange', icon: Wand2 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="text-center">
                <div className={`w-12 h-12 bg-${item.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-6 h-6 text-${item.color}-600`} />
                </div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Productivity Stats */}
      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-4">📈 Productivity Impact</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span>Weekly Content Output</span>
              <span className="font-semibold">{workflow.weeklyContent} pieces</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span>Time Saved vs Manual</span>
              <span className="font-semibold text-green-600">+230%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <p className="font-semibold">AI Efficiency Score: 92/100</p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">You're in the top 5% of AI-powered creators!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIWorkflow;