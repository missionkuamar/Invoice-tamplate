// App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Comp1_Navbar from './components/Comp1_Navbar';
import Comp2_Sidebar from './components/Comp2_Sidebar';
import Comp8_Footer from './components/Comp8_Footer';
import Page1_Home from './pages/Page1_Home';
import Page2_Dashboard from './pages/Page2_Dashboard';
import Page3_Skills from './pages/Page3_Skills';
import Page4_Achievements from './pages/Page4_Achievements';
import Page5_Radar from './pages/Page5_Radar';
import Page6_Profile from './pages/Page6_Profile';
import Page7_Leaderboard from './pages/Page7_Leaderboard';
import Page8_Contact from './pages/Page8_Contact';
import useLocalStorage from './hooks/useLocalStorage';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [playerData, setPlayerData] = useLocalStorage('cyberverse-data', {
    level: 1,
    xp: 0,
    xpToNext: 100,
    kills: 0,
    deaths: 0,
    headshots: 0,
    wins: 0,
    skillPoints: 3,
    totalXP: 0,
    skills: {
      'Cyber Strike': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Neon Shield': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Quantum Dash': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
      'Hacking Expert': { level: 0, maxLevel: 5, cost: 1, unlocked: false },
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950">
      <Comp1_Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} playerData={playerData} />
      <Comp2_Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <main className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className="mt-10">
          <Routes>
            <Route path="/" element={<Page1_Home playerData={playerData} />} />
            <Route path="/dashboard" element={<Page2_Dashboard playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/skills" element={<Page3_Skills playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/achievements" element={<Page4_Achievements playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/radar" element={<Page5_Radar />} />
            <Route path="/profile" element={<Page6_Profile playerData={playerData} setPlayerData={setPlayerData} />} />
            <Route path="/leaderboard" element={<Page7_Leaderboard />} />
            <Route path="/contact" element={<Page8_Contact />} />
          </Routes>
          </div>
        </div>
      </main>
      <Comp8_Footer />
    </div>
  );
};

export default App;