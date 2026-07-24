import React from 'react';
import { Sun, Moon, Compass, MapPin, Sparkles, Bookmark, Settings, Navigation } from 'lucide-react';
import { UserLocation } from '../types';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenGenerate: () => void;
  onOpenSaved: () => void;
  onOpenTraffic: () => void;
  userLocation: UserLocation | null;
  onDetectLocation: () => void;
  isDetectingLocation: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  onOpenGenerate,
  onOpenSaved,
  onOpenTraffic,
  userLocation,
  onDetectLocation,
  isDetectingLocation
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-[#121318]/90 glass-panel border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-bold text-sm shadow-sm">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">
            TripPlan
          </span>
        </div>

        {/* Navigation Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-semibold text-zinc-900 dark:text-white hover:opacity-80 transition-opacity"
          >
            홈 (Itinerary)
          </button>
          <button 
            onClick={onOpenTraffic}
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Navigation className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            실시간 교통정보
          </button>
          <button 
            onClick={onOpenSaved}
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Bookmark className="w-4 h-4" />
            저장된 일정
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* GPS Location Button */}
          <button
            onClick={onDetectLocation}
            disabled={isDetectingLocation}
            title="현재 위치 기반 가까운 정류장 감지"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all active:scale-95"
          >
            <MapPin className={`w-3.5 h-3.5 ${isDetectingLocation ? 'animate-bounce text-amber-500' : 'text-zinc-600 dark:text-zinc-300'}`} />
            <span className="hidden sm:inline">
              {isDetectingLocation ? 'GPS 감지 중...' : userLocation?.addressName || '내 위치 감지'}
            </span>
          </button>

          {/* AI Generator Button */}
          <button
            onClick={onOpenGenerate}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-black dark:bg-white text-white dark:text-black text-xs font-bold hover:opacity-90 transition-all active:scale-95 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>새 일정 생성</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            title={darkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors active:scale-95"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenTraffic}
            title="교통 설정 & 노선도"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors active:scale-95"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
