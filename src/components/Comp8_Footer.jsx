// components/Comp8_Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaInstagram, FaDiscord, FaHeart } from 'react-icons/fa';

const Comp8_Footer = () => {
  const socials = [
    { icon: <FaGithub />, url: '#', color: 'hover:text-gray-400' },
    { icon: <FaTwitter />, url: '#', color: 'hover:text-cyan-400' },
    { icon: <FaInstagram />, url: '#', color: 'hover:text-pink-400' },
    { icon: <FaDiscord />, url: '#', color: 'hover:text-purple-400' },
  ];
  
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-t border-cyan-500/20 py-6 mt-auto bg-black/50 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500 font-mono">
            © 2024 CYBERVERSE | All rights reserved
          </div>
          
          <div className="flex gap-4">
            {socials.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`text-gray-500 ${social.color} transition-all text-xl`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
          
          <div className="text-xs text-gray-600 flex items-center gap-1">
            Built with <FaHeart className="text-red-500 text-xs animate-pulse" /> React + Three.js
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Comp8_Footer;