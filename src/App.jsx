import React, { useState, useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Menu } from 'lucide-react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ReelsPage from './pages/ReelsPage';
import AIWorkflowPage from './pages/AIWorkflowPage';
import CollaborationsPage from './pages/CollaborationsPage';
import SettingsPage from './pages/SettingsPage';
import { ThemeContext } from './contexts/ThemeContext';

function App() {
  const { currentTheme, themes } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`min-h-screen ${themes[currentTheme].bg} ${themes[currentTheme].text}`}>
      <Toaster position="top-right" />
      <Navbar />
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed bottom-4 right-4 z-50 p-3 bg-purple-600 text-white rounded-full shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/reels" element={<ReelsPage />} />
          <Route path="/ai-workflow" element={<AIWorkflowPage />} />
          <Route path="/collaborations" element={<CollaborationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;