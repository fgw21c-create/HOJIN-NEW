import React from 'react';
import { Home, Map, Bookmark, User, Sparkles, Navigation } from 'lucide-react';

interface BottomActionBarProps {
  matchScore: number;
  onRegenerate: () => void;
  onSave: () => void;
  onOpenTraffic: () => void;
  onOpenSaved: () => void;
  activeMobileTab: string;
  setActiveMobileTab: (tab: string) => void;
  isSavedNotification?: boolean;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({
  matchScore,
  onRegenerate,
  onSave,
  onOpenTraffic,
  onOpenSaved,
  activeMobileTab,
  setActiveMobileTab,
  isSavedNotification
}) => {
  return (
    <>
      {/* Floating Action Bar (Desktop & Tablet) */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#121318]/95 glass-panel border-t border-zinc-200 dark:border-zinc-800 transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between">
          {/* AI Match Meter */}
          <div className="flex-1 max-w-md hidden sm:block">
            <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
              <span className="font-bold text-zinc-900 dark:text-white">
                AI 일치도 {matchScore}%
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">
                취향 기반 최적화 완료
              </span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-black dark:bg-white transition-all duration-1000 ease-out rounded-full"
                style={{ width: `${matchScore}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {isSavedNotification && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 animate-fade-in mr-2 hidden sm:inline">
                ✓ 일정 저장 완료!
              </span>
            )}

            <button
              onClick={onRegenerate}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl border border-black dark:border-white text-black dark:text-white text-xs md:text-sm font-bold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all active:scale-95 whitespace-nowrap"
            >
              다시 생성
            </button>

            <button
              onClick={onSave}
              className="flex-1 sm:flex-initial px-8 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black text-xs md:text-sm font-bold hover:opacity-90 transition-all active:scale-95 whitespace-nowrap shadow-md"
            >
              확정 및 저장
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#121318] border-t border-zinc-200 dark:border-zinc-800 h-16 flex items-center justify-around px-2 shadow-lg">
        <button
          onClick={() => {
            setActiveMobileTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
            activeMobileTab === 'home' ? 'text-black dark:text-white font-bold' : 'text-zinc-400'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </button>

        <button
          onClick={() => {
            setActiveMobileTab('traffic');
            onOpenTraffic();
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
            activeMobileTab === 'traffic' ? 'text-black dark:text-white font-bold' : 'text-zinc-400'
          }`}
        >
          <Navigation className="w-5 h-5" />
          <span className="text-[10px]">교통 Live</span>
        </button>

        <button
          onClick={() => {
            setActiveMobileTab('saved');
            onOpenSaved();
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
            activeMobileTab === 'saved' ? 'text-black dark:text-white font-bold' : 'text-zinc-400'
          }`}
        >
          <Bookmark className="w-5 h-5" />
          <span className="text-[10px]">Saved</span>
        </button>

        <button
          onClick={onRegenerate}
          className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg text-zinc-400"
        >
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span className="text-[10px]">AI 생성</span>
        </button>
      </nav>
    </>
  );
};
