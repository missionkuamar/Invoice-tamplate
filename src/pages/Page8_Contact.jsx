// pages/Page8_Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaInstagram, FaDiscord, FaEnvelope, FaPhone, FaMapMarker, FaPaperPlane } from 'react-icons/fa';

const Page8_Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };
  
  const contactInfo = [
    { icon: <FaEnvelope />, label: 'Email', value: 'contact@cyberverse.com', color: 'cyan' },
    { icon: <FaPhone />, label: 'Phone', value: '+1 (555) 123-4567', color: 'purple' },
    { icon: <FaMapMarker />, label: 'Location', value: 'Neon City, Cyberspace', color: 'pink' },
  ];
  
  const socials = [
    { icon: <FaGithub />, name: 'GitHub', url: '#', color: 'hover:text-gray-400' },
    { icon: <FaTwitter />, name: 'Twitter', url: '#', color: 'hover:text-cyan-400' },
    { icon: <FaInstagram />, name: 'Instagram', url: '#', color: 'hover:text-pink-400' },
    { icon: <FaDiscord />, name: 'Discord', url: '#', color: 'hover:text-purple-400' },
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-gray-500 text-sm">Get in touch with our team</p>
      </motion.div>
      
      {/* Contact Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>📧</span> Send us a message
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Your Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="w-full bg-white/10 rounded-lg px-4 py-3 border border-white/10 focus:border-cyan-500 focus:outline-none transition-all"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="w-full bg-white/10 rounded-lg px-4 py-3 border border-white/10 focus:border-cyan-500 focus:outline-none transition-all"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-1">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows="4"
                className="w-full bg-white/10 rounded-lg px-4 py-3 border border-white/10 focus:border-cyan-500 focus:outline-none transition-all resize-none"
                placeholder="Type your message here..."
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
            >
              <FaPaperPlane /> Send Message
            </motion.button>
          </form>
          
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-green-500/20 border border-green-500 rounded-lg text-center text-sm text-green-400"
            >
              ✓ Message sent successfully! We'll get back to you soon.
            </motion.div>
          )}
        </motion.div>
        
        {/* Contact Info */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>📍</span> Contact Information
            </h2>
            
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-4 p-3 rounded-xl bg-${info.color}-500/10 border border-${info.color}-500/30`}
                >
                  <div className={`text-${info.color}-400 text-xl`}>{info.icon}</div>
                  <div>
                    <div className="text-xs text-gray-400">{info.label}</div>
                    <div className="font-medium">{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>🌐</span> Follow Us
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              {socials.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 ${social.color} transition-all`}
                >
                  <span className="text-xl">{social.icon}</span>
                  <span>{social.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Support Hours */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-4 border border-cyan-500/20 text-center"
          >
            <div className="text-2xl mb-2">🕐</div>
            <div className="font-bold">24/7 Support Available</div>
            <div className="text-sm text-gray-400">We're here to help you anytime!</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Page8_Contact;