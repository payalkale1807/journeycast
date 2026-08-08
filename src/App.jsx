import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LeftSidebar from './components/layout/LeftSidebar';
import TopBar from './components/layout/TopBar';
import RightPanel from './components/layout/RightPanel';
import DashboardPage from './pages/DashboardPage';
import GeneratePage from './pages/GeneratePage';
import PlayerPage from './pages/PlayerPage';
import HistoryPage from './pages/HistoryPage';
import FavoritesPage from './pages/FavoritesPage';
import AchievementsPage from './pages/AchievementsPage';
import SettingsPage from './pages/SettingsPage';
import { useEffect } from "react";
import { api } from "./services/api";
import { Sparkles, CheckCircle, Info } from 'lucide-react';

const NotificationToast = () => {
  const { notification } = useApp();
  if (!notification) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-subtle">
      <div className="bg-amber-300 border-4 border-slate-900 px-4 py-3 shadow-[6px_6px_0px_#0F172A] flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-amber-900 animate-spin" />
        <span className="font-pixel-heading text-xs text-amber-950">
          {notification.message}
        </span>
      </div>
    </div>
  );
};

function AppLayout() {
  return (
    <div className="min-h-screen bg-sky-200 flex flex-col font-pixel-body text-slate-900 antialiased selection:bg-amber-300">
      <div className="flex flex-1 min-h-screen">
        {/* Left Fixed Sidebar */}
        <LeftSidebar />

        {/* Center Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/generate" element={<GeneratePage />} />
              <Route path="/player" element={<PlayerPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>

        {/* Right Explorer Profile & Quest Stats Panel */}
        <RightPanel />
      </div>

      {/* Global Pixel Toast Notification Popup */}
      <NotificationToast />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    api.health()
      .then((data) => {
        console.log("Backend connected:", data);
      })
      .catch((error) => {
        console.error("Backend connection failed:", error);
      });
  }, []);
  return (
    <AppProvider>
      <Router>
        <AppLayout />
      </Router>
    </AppProvider>
  );
}
