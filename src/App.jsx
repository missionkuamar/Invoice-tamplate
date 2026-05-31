// App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import SkillsPage from './pages/SkillsPage';
import AchievementsPage from './pages/AchievementsPage';
import RadarPage from './pages/RadarPage';
import ProfilePage from './pages/ProfilePage';
import LeaderboardPage from './pages/LeaderboardPage';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [playerData, setPlayerData] = useLocalStorage('gaming-portfolio', {
    level: 1,
    xp: 0,
    xpToNext: 100,
    kills: 0,
    deaths: 0,
    headshots: 0,
    wins: 0,
    skillPoints: 3,
    skills: {
      'Blade Master': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Shadow Step': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Dragon Rage': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Arcane Wisdom': { level: 0, maxLevel: 5, cost: 1, unlocked: false }
    },
    achievements: [],
    totalXP: 0
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} playerData={playerData} />
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <main className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className='mt-10'>
            <Routes >
            <Route path="/" element={<HomePage playerData={playerData} />} />
            <Route path="/dashboard" element={<DashboardPage playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/skills" element={<SkillsPage playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/achievements" element={<AchievementsPage playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/radar" element={<RadarPage />} />
            <Route path="/profile" element={<ProfilePage playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
          </Routes>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;