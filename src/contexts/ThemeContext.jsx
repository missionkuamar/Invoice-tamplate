// src/contexts/ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const themes = {
  dark: {
    name: 'Dark',
    primary: 'from-gray-800 to-gray-900',
    accent: 'from-purple-600 to-pink-600',
    card: 'bg-gray-800/50',
    text: 'text-white',
    border: 'border-gray-700'
  },
  light: {
    name: 'Light',
    primary: 'from-gray-50 to-gray-100',
    accent: 'from-purple-500 to-pink-500',
    card: 'bg-white',
    text: 'text-gray-900',
    border: 'border-gray-200'
  },
  cyberpunk: {
    name: 'Cyberpunk',
    primary: 'from-cyan-900 to-purple-900',
    accent: 'from-cyan-400 to-purple-500',
    card: 'bg-black/50 backdrop-blur',
    text: 'text-cyan-400',
    border: 'border-cyan-500/30'
  },
  sunset: {
    name: 'Sunset',
    primary: 'from-orange-900 to-red-900',
    accent: 'from-orange-400 to-red-500',
    card: 'bg-orange-900/30 backdrop-blur',
    text: 'text-orange-100',
    border: 'border-orange-500/30'
  },
  forest: {
    name: 'Forest',
    primary: 'from-emerald-900 to-teal-900',
    accent: 'from-emerald-400 to-teal-500',
    card: 'bg-emerald-900/30 backdrop-blur',
    text: 'text-emerald-100',
    border: 'border-emerald-500/30'
  }
};

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('creatorTheme');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('creatorTheme', currentTheme);
    document.documentElement.className = currentTheme === 'light' ? 'light' : currentTheme;
    if (currentTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add(currentTheme);
    }
  }, [currentTheme]);

  const themeStyles = themes[currentTheme] || themes.dark;

  return (
    <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, themeStyles, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};