// components/Notification.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Notification = ({ notifications, onClose }) => {
  const getIcon = (type) => {
    switch(type) {
      case 'levelup': return '🔥';
      case 'xp': return '✨';
      case 'skill': return '⚡';
      case 'death': return '💀';
      case 'achievement': return '🏆';
      default: return '📢';
    }
  };
  
  const getColor = (type) => {
    switch(type) {
      case 'levelup': return 'from-yellow-500 to-orange-500';
      case 'xp': return 'from-green-500 to-emerald-500';
      case 'skill': return 'from-purple-500 to-pink-500';
      case 'death': return 'from-red-500 to-red-700';
      case 'achievement': return 'from-cyan-500 to-blue-500';
      default: return 'from-cyan-500 to-blue-500';
    }
  };
  
  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      <AnimatePresence>
        {notifications.map(notif => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`bg-gradient-to-r ${getColor(notif.type)} rounded-xl shadow-2xl overflow-hidden cursor-pointer`}
            onClick={() => onClose(notif.id)}
          >
            <div className="px-4 py-3 flex items-center gap-3">
              <div className="text-2xl">{getIcon(notif.type)}</div>
              <div className="flex-1">
                <p className="text-white text-sm font-bold">{notif.message}</p>
              </div>
            </div>
            <motion.div 
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 3, ease: 'linear' }}
              className="h-1 bg-white/30"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Notification;