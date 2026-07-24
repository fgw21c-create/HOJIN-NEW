import React from 'react';
import { DayItinerary } from '../types';

interface DaySelectorProps {
  days: DayItinerary[];
  activeDayIndex: number;
  onSelectDay: (index: number) => void;
}

export const DaySelector: React.FC<DaySelectorProps> = ({
  days,
  activeDayIndex,
  onSelectDay
}) => {
  const activeDay = days[activeDayIndex] || days[0];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Day {activeDay?.dayNumber || 1}: {activeDay?.themeTitle || '일정'}
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          {activeDay?.dateStr || ''} | 총 {activeDay?.spots.length || 0}개 추천 스팟
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
        {days.map((day, idx) => {
          const isActive = idx === activeDayIndex;
          return (
            <button
              key={idx}
              onClick={() => onSelectDay(idx)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all shrink-0 ${
                isActive
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-xs'
                  : 'bg-white dark:bg-[#121318] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              Day {day.dayNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
};
