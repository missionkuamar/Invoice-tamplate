// pages/Page5_Radar.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Comp7_RadarCanvas from '../components/Comp7_RadarCanvas';

const Page5_Radar = () => {
  const [scanMode, setScanMode] = useState('active');
  const [detectionRange, setDetectionRange] = useState(100);
  
  const enemies = [
    { id: 1, type: 'Hostile', distance: 45, direction: 'NE', threat: 'Critical', color: 'red' },
    { id: 2, type: 'Hostile', distance: 72, direction: 'SW', threat: 'High', color: 'orange' },
    { id: 3, type: 'Neutral', distance: 30, direction: 'NW', threat: 'Low', color: 'yellow' },
    { id: 4, type: 'Friendly', distance: 88, direction: 'SE', threat: 'None', color: 'green' },
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          3D Quantum Radar
        </h1>
        <p className="text-gray-500 text-sm">Real-time threat detection system</p>
      </motion.div>
      
      {/* Radar and Controls Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Radar Display */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>📡</span> LIVE SCAN
            </h2>
            <Comp7_RadarCanvas />
          </div>
        </div>
        
        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Scan Mode */}
          <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <h3 className="font-bold mb-3">Scan Mode</h3>
            <div className="flex gap-2">
              {['active', 'passive', 'stealth'].map(mode => (
                <motion.button
                  key={mode}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setScanMode(mode)}
                  className={`flex-1 py-2 rounded-lg capitalize transition-all ${
                    scanMode === mode 
                      ? 'bg-gradient-to-r from-cyan-600 to-purple-600' 
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {mode}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Detection Range */}
          <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <h3 className="font-bold mb-3">Detection Range</h3>
            <input 
              type="range" 
              min="50" 
              max="200" 
              value={detectionRange}
              onChange={(e) => setDetectionRange(e.target.value)}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between mt-2 text-sm">
              <span>50m</span>
              <span className="text-cyan-400">{detectionRange}m</span>
              <span>200m</span>
            </div>
          </div>
          
          {/* Radar Stats */}
          <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <h3 className="font-bold mb-3">Radar Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Scan Frequency</span>
                <span className="text-cyan-400">3.2 GHz</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Signal Strength</span>
                <span className="text-green-400">98%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Active Threats</span>
                <span className="text-red-400">{enemies.filter(e => e.type === 'Hostile').length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enemy List */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>⚠️</span> DETECTED THREATS
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {enemies.map(enemy => (
            <motion.div
              key={enemy.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className={`p-4 rounded-xl bg-${enemy.color}-500/20 border border-${enemy.color}-500/50`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold">{enemy.type}</div>
                  <div className="text-sm text-gray-400">{enemy.distance}m • {enemy.direction}</div>
                </div>
                <div className={`w-2 h-2 rounded-full animate-pulse bg-${enemy.color}-500`} />
              </div>
              <div className={`text-xs mt-2 text-${enemy.color}-400`}>Threat: {enemy.threat}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page5_Radar;