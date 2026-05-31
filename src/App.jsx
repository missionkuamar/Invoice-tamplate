// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { DataProvider } from './contexts/DataContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import InstagramAnalytics from './pages/InstagramAnalytics';
import YouTubeAnalytics from './pages/YouTubeAnalytics';
import ViralReels from './pages/ViralReels';
import AIWorkflow from './pages/AIWorkflow';
import BrandCollaborations from './pages/BrandCollaborations';
import ContentCalendar from './pages/ContentCalendar';
import AudienceInsights from './pages/AudienceInsights';
import Settings from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="instagram" element={<InstagramAnalytics />} />
            <Route path="youtube" element={<YouTubeAnalytics />} />
            <Route path="reels" element={<ViralReels />} />
            <Route path="ai-workflow" element={<AIWorkflow />} />
            <Route path="collaborations" element={<BrandCollaborations />} />
            <Route path="calendar" element={<ContentCalendar />} />
            <Route path="insights" element={<AudienceInsights />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;