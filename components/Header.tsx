import React from 'react';
import { AppView } from '../types';
import { Icons } from '../constants';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => onNavigate(AppView.LANDING)}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14487f] to-[#43b049] flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 tracking-tight">
            NEXUS SUITE
          </span>
        </div>

        <nav className="flex items-center space-x-4">
          {currentView !== AppView.LANDING && (
            <button
              onClick={() => onNavigate(AppView.LANDING)}
              className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2"
              aria-label="Home"
            >
              <Icons.Home />
              <span className="hidden sm:inline text-sm font-medium">Dashboard</span>
            </button>
          )}
          
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#14487f] to-[#43b049] p-[2px]">
            <div className="h-full w-full rounded-full bg-[#0f172a] flex items-center justify-center text-xs font-bold text-white">
              US
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
