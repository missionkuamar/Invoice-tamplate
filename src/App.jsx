// App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Arena from './pages/Arena';
import Skills from './pages/Skills';
import Trophies from './pages/Trophies';
import Radar from './pages/Radar';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  const [playerData, setPlayerData] = useState({
    name: 'NEXUS_ELITE',
    level: 42,
    rank: 'DIAMOND',
    xp: 6750,
    xpToNext: 10000,
    kills: 2847,
    deaths: 1234,
    wins: 156,
    skillPoints: 7,
    kd: 2.31,
    winRate: 68,
    avatar: '👾'
  });

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#0f1520] to-[#0a0a0a]">
      <ParticlesBackground />
      <Navbar playerData={playerData} />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home playerData={playerData} />} />
          <Route path="/arena" element={<Arena playerData={playerData} setPlayerData={setPlayerData} />} />
          <Route path="/skills" element={<Skills playerData={playerData} setPlayerData={setPlayerData} />} />
          <Route path="/trophies" element={<Trophies playerData={playerData} />} />
          <Route path="/radar" element={<Radar />} />
          <Route path="/profile" element={<Profile playerData={playerData} />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;