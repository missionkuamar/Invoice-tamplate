// pages/Radar.jsx
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, MapPin, Radar as RadarIcon, Wifi } from 'lucide-react';

const Radar = () => {
  const canvasRef = useRef(null);
  const [scanMode, setScanMode] = useState('active');
  const [detectedEnemies, setDetectedEnemies] = useState(4);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let angle = 0;
    let animationId;

    const resize = () => {
      canvas.width = 500;
      canvas.height = 500;
    };

    const drawRadar = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = 200;

      // Clear
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);

      // Circles
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 1.5;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * (i / 4), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.stroke();

      // Diagonal lines
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.7, cy - radius * 0.7);
      ctx.lineTo(cx + radius * 0.7, cy + radius * 0.7);
      ctx.moveTo(cx + radius * 0.7, cy - radius * 0.7);
      ctx.lineTo(cx - radius * 0.7, cy + radius * 0.7);
      ctx.stroke();

      // Scanning line
      angle += 0.015;
      const scanX = cx + Math.cos(angle) * radius;
      const scanY = cy + Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(scanX, scanY);
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Gradient sweep
      const grad = ctx.createLinearGradient(cx, cy, scanX, scanY);
      grad.addColorStop(0, 'rgba(0, 255, 255, 0.3)');
      grad.addColorStop(1, 'rgba(0, 255, 255, 0)');
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(scanX, scanY);
      ctx.lineTo(cx + Math.cos(angle + 0.3) * radius, cy + Math.sin(angle + 0.3) * radius);
      ctx.fillStyle = grad;
      ctx.fill();

      // Enemy blips
      const enemies = [
        { angle: angle * 1.8, dist: 0.6 },
        { angle: angle * 2.2, dist: 0.4 },
        { angle: angle * 1.4 + 2, dist: 0.8 },
        { angle: angle * 2.5 - 1, dist: 0.3 },
      ];

      enemies.forEach(enemy => {
        const ex = cx + Math.cos(enemy.angle) * radius * enemy.dist;
        const ey = cy + Math.sin(enemy.angle) * radius * enemy.dist;
        ctx.beginPath();
        ctx.arc(ex, ey, 5 + Math.sin(Date.now() * 0.01) * 2, 0, Math.PI * 2);
        ctx.fillStyle = '#ff3366';
        ctx.fill();
      });

      // Center
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#00ffff';
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00ffff';

      animationId = requestAnimationFrame(drawRadar);
    };

    resize();
    drawRadar();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          TACTICAL RADAR
        </h1>
        <p className="text-gray-500">Real-time threat detection</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Radar Display */}
        <div className="lg:col-span-2">
          <div className="glass-premium rounded-xl p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <RadarIcon size={20} className="text-cyan-400" />
              LIVE SCAN
            </h2>
            <div className="flex justify-center">
              <canvas ref={canvasRef} width={500} height={500} className="w-full max-w-[500px] h-auto" />
            </div>
          </div>
        </div>

        {/* Radar Info */}
        <div className="space-y-4">
          {/* Scan Mode */}
          <div className="glass-premium rounded-xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Activity size={18} className="text-cyan-400" />
              SCAN MODE
            </h3>
            <div className="flex gap-2">
              {['active', 'passive', 'stealth'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setScanMode(mode)}
                  className={`flex-1 py-2 rounded-lg capitalize transition-all ${
                    scanMode === mode 
                      ? 'bg-gradient-to-r from-cyan-600 to-purple-600' 
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="glass-premium rounded-xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Wifi size={18} className="text-cyan-400" />
              RADAR STATS
            </h3>
            <div className="space-y-3">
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
                <span className="text-red-400">{detectedEnemies}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Detection Range</span>
                <span className="text-cyan-400">2.5 KM</span>
              </div>
            </div>
          </div>

          {/* Threat Indicators */}
          <div className="glass-premium rounded-xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <MapPin size={18} className="text-cyan-400" />
              THREAT INDICATORS
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-sm">Critical Threat - 45m NE</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
                <span className="text-sm">High Threat - 72m SW</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-sm">Medium Threat - 30m NW</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 glass-premium rounded-xl p-4">
        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-xs text-gray-400">Critical Threat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full" />
            <span className="text-xs text-gray-400">High Threat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="text-xs text-gray-400">Medium Threat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-xs text-gray-400">Friendly</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Radar;