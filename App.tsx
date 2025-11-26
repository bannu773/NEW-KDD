import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { GeminiChat } from './components/apps/GeminiChat';
import { Dashboard } from './components/apps/Dashboard';
import { AppView } from './types';

const PlaceholderApp: React.FC<{ title: string; color: string }> = ({ title, color }) => (
  <div className="flex items-center justify-center h-[70vh] w-full">
    <div className="bg-[#1e293b]/50 backdrop-blur-md border border-white/10 p-12 rounded-3xl shadow-2xl text-center max-w-lg mx-4">
        <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: `${color}20`, color: color }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            </svg>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
        <p className="text-gray-400 mb-8">This module is currently being initialized. Please check back later.</p>
        <button className="px-6 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors text-white">
            View Documentation
        </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);

  const renderView = () => {
    switch (currentView) {
      case AppView.LANDING:
        return <LandingPage onSelectApp={setCurrentView} />;
      case AppView.GEMINI_CHAT:
        return <GeminiChat />;
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.TASKS:
        return <PlaceholderApp title="TaskFlow" color="#43b049" />;
      case AppView.CLOUD:
        return <PlaceholderApp title="CloudVault" color="#14487f" />;
      case AppView.CALENDAR:
        return <PlaceholderApp title="TimeSync" color="#43b049" />;
      case AppView.DEV_TOOLS:
        return <PlaceholderApp title="DevStudio" color="#14487f" />;
      case AppView.SETTINGS:
        return <PlaceholderApp title="System Config" color="#94a3b8" />;
      default:
        return <LandingPage onSelectApp={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#141b2d] to-[#0f2027] overflow-x-hidden selection:bg-[#43b049] selection:text-white">
      {/* Background ambient mesh */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#14487f]/10 blur-[120px]" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#43b049]/10 blur-[120px]" />
      </div>

      <Header currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="relative z-10 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
        {renderView()}
      </main>
    </div>
  );
};

export default App;