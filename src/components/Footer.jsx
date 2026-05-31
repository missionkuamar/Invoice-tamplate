// components/Footer.jsx
import React from 'react';
import { FaGithub, FaTwitter, FaInstagram, FaDiscord } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-cyan-500/20 py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500">
            © 2024 GAMING PORTFOLIO | All rights reserved
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-cyan-400 transition-all text-xl">
              <FaGithub />
            </a>
            <a href="#" className="text-gray-500 hover:text-cyan-400 transition-all text-xl">
              <FaTwitter />
            </a>
            <a href="#" className="text-gray-500 hover:text-cyan-400 transition-all text-xl">
              <FaInstagram />
            </a>
            <a href="#" className="text-gray-500 hover:text-cyan-400 transition-all text-xl">
              <FaDiscord />
            </a>
          </div>
          
          <div className="text-xs text-gray-600">
            Built with React + TailwindCSS
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;