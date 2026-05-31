import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

const themes = {
  default: {
    primary: 'from-purple-600 to-pink-600',
    secondary: 'from-blue-600 to-cyan-600',
    accent: 'from-orange-500 to-red-500',
    bg: 'bg-gray-50',
    card: 'bg-white',
    text: 'text-gray-900'
  },
  dark: {
    primary: 'from-indigo-600 to-purple-600',
    secondary: 'from-cyan-600 to-blue-600',
    accent: 'from-red-500 to-pink-500',
    bg: 'bg-gray-900',
    card: 'bg-gray-800',
    text: 'text-white'
  },
  ocean: {
    primary: 'from-teal-500 to-blue-600',
    secondary: 'from-cyan-500 to-teal-500',
    accent: 'from-emerald-500 to-teal-500',
    bg: 'bg-gradient-to-br from-teal-50 to-blue-50',
    card: 'bg-white/90',
    text: 'text-gray-800'
  },
  sunset: {
    primary: 'from-orange-500 to-red-600',
    secondary: 'from-pink-500 to-orange-500',
    accent: 'from-yellow-500 to-orange-500',
    bg: 'bg-gradient-to-br from-orange-50 to-pink-50',
    card: 'bg-white/90',
    text: 'text-gray-800'
  },
  forest: {
    primary: 'from-green-600 to-emerald-600',
    secondary: 'from-emerald-500 to-green-500',
    accent: 'from-lime-500 to-green-500',
    bg: 'bg-gradient-to-br from-green-50 to-emerald-50',
    card: 'bg-white/90',
    text: 'text-gray-800'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setCurrentTheme(savedTheme);
    
    const savedDark = localStorage.getItem('darkMode');
    if (savedDark) setIsDarkMode(JSON.parse(savedDark));
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const changeTheme = (themeName) => {
    setCurrentTheme(themeName);
    localStorage.setItem('theme', themeName);
  };

  return (
    <ThemeContext.Provider value={{ themes, currentTheme, changeTheme, isDarkMode, setIsDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};