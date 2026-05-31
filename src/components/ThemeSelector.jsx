import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Palette, Sun, Moon } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';

const ThemeSelector = () => {
  const { themes, currentTheme, changeTheme, isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  
  const themeList = [
    { name: 'default', label: 'Default', color: 'from-purple-600 to-pink-600' },
    { name: 'dark', label: 'Dark', color: 'from-indigo-600 to-purple-600' },
    { name: 'ocean', label: 'Ocean', color: 'from-teal-500 to-blue-600' },
    { name: 'sunset', label: 'Sunset', color: 'from-orange-500 to-red-600' },
    { name: 'forest', label: 'Forest', color: 'from-green-600 to-emerald-600' }
  ];

  return (
    <div className="relative group">
      <button className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition">
        <Palette className="w-5 h-5" />
      </button>
      
      <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
        <div className="p-3 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b dark:border-gray-700">
            <span className="text-sm font-semibold">Themes</span>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1 rounded-lg bg-gray-100 dark:bg-gray-700"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {themeList.map((theme) => (
              <motion.button
                key={theme.name}
                whileHover={{ scale: 1.02 }}
                onClick={() => changeTheme(theme.name)}
                className={`p-2 rounded-lg text-xs font-medium transition-all ${
                  currentTheme === theme.name
                    ? `bg-gradient-to-r ${theme.color} text-white`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {theme.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;