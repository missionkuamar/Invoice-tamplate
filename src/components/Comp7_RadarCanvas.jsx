// components/Comp7_RadarCanvas.jsx
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const Comp7_RadarCanvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let angle = 0;
    let animationId;
    
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    
    const drawRadar = () => {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const centerX = w / 2;
      const centerY = h / 2;
      const radius = Math.min(w, h) / 2 - 10;
      
      ctx.clearRect(0, 0, w, h);
      
      // Background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(0, 0, w, h);
      
      // Outer circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Inner circles
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * (i / 3), 0, 2 * Math.PI);
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
        ctx.stroke();
      }
      
      // Cross lines
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - radius);
      ctx.lineTo(centerX, centerY + radius);
      ctx.moveTo(centerX - radius, centerY);
      ctx.lineTo(centerX + radius, centerY);
      ctx.stroke();
      
      // Diagonal lines
      ctx.beginPath();
      ctx.moveTo(centerX - radius * 0.7, centerY - radius * 0.7);
      ctx.lineTo(centerX + radius * 0.7, centerY + radius * 0.7);
      ctx.moveTo(centerX + radius * 0.7, centerY - radius * 0.7);
      ctx.lineTo(centerX - radius * 0.7, centerY + radius * 0.7);
      ctx.stroke();
      
      // Scanning line
      angle += 0.02;
      const scanX = centerX + Math.cos(angle) * radius;
      const scanY = centerY + Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(scanX, scanY);
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Gradient sweep
      const grad = ctx.createLinearGradient(centerX, centerY, scanX, scanY);
      grad.addColorStop(0, 'rgba(0, 255, 255, 0.4)');
      grad.addColorStop(1, 'rgba(0, 255, 255, 0)');
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(scanX, scanY);
      ctx.lineTo(centerX + Math.cos(angle + 0.3) * radius, centerY + Math.sin(angle + 0.3) * radius);
      ctx.fillStyle = grad;
      ctx.fill();
      
      // Enemy blips
      const blips = [
        { angle: Date.now() * 0.003, dist: 0.6, pulse: true },
        { angle: Date.now() * 0.005 + 2, dist: 0.4, pulse: true },
        { angle: Date.now() * 0.004 + 4, dist: 0.8, pulse: false },
      ];
      
      blips.forEach(blip => {
        const blipX = centerX + Math.cos(blip.angle) * radius * blip.dist;
        const blipY = centerY + Math.sin(blip.angle) * radius * blip.dist;
        ctx.beginPath();
        ctx.arc(blipX, blipY, blip.pulse ? 4 + Math.sin(Date.now() * 0.01) * 2 : 3, 0, 2 * Math.PI);
        ctx.fillStyle = blip.pulse ? '#ff3366' : '#ff6600';
        ctx.fill();
      });
      
      // Center dot
      ctx.beginPath();
      ctx.arc(centerX, centerY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#00ffff';
      ctx.fill();
      ctx.shadowBlur = 10;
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
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-80 rounded-xl bg-black/50 border border-cyan-500/30"
      />
      <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-t from-transparent to-cyan-500/10" />
    </motion.div>
  );
};

export default Comp7_RadarCanvas;