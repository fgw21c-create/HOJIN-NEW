import React from 'react';
import { Calendar, Train, Tag, Navigation, Radio, MapPin } from 'lucide-react';
import { ItineraryData, NearestStation } from '../types';

interface BentoSummaryProps {
  itinerary: ItineraryData;
  nearestStation: NearestStation | null;
  onOpenTraffic: () => void;
  onOpenGenerate: () => void;
  onSelectTransport: (transportName: string) => void;
}

export const BentoSummary: React.FC<BentoSummaryProps> = ({
  itinerary,
  nearestStation,
  onOpenTraffic,
  onOpenGenerate,
  onSelectTransport
}) => {
  return (
    <div className="space-y-4 mb-10">
      {/* Real-time Transit & Geolocation Status Banner */}
      <div className="bg-zinc-900 dark:bg-zinc-900 text-white rounded-xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm border border-zinc-800">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 mt-0.5">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">REAL-TIME TRAFFIC LIVE</span>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="text-sm font-medium text-zinc-200">
              {nearestStation ? (
                <span>
                  📍 <strong className="text-white">{nearestStation.stationName}</strong> (도보 {nearestStation.walkMinutes}분, {nearestStation.distanceMeters}m) |{' '}
                  <span className="text-emerald-300">
                    {nearestStation.nextArrivals[0]?.line}: {nearestStation.nextArrivals[0]?.arrivalTimeMins}분 후 도착 예정
                  </span>
                </span>
              ) : (
                '실시간 대중교통 및 요금 정보가 동기화 중입니다.'
              )}
            </p>
          </div>
        </div>

        <button
          onClick={onOpenTraffic}
          className="w-full md:w-auto px-4 py-2 rounded-lg bg-white text-black hover:bg-zinc-100 text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>실시간 정류장/노선 확인</span>
        </button>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: DURATION */}
        <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between transition-colors shadow-xs">
          <div>
            <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2">
              DURATION
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">
              {itinerary.startDate} — {itinerary.endDate}
            </h3>
          </div>
          <div className="mt-6 flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">{itinerary.durationDays}</span>
          </div>
        </div>

        {/* Card 2: TRANSPORT */}
        <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between transition-colors shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                TRANSPORT
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                실시간 요금 적용
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">
              {itinerary.transportName}
            </h3>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <Train className="w-4 h-4" />
              <span className="text-sm font-medium">{itinerary.transportBenefit}</span>
            </div>
          </div>
        </div>

        {/* Card 3: PREFERENCES */}
        <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between transition-colors shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                PREFERENCES
              </span>
              <button 
                onClick={onOpenGenerate}
                className="text-xs text-zinc-500 hover:text-black dark:hover:text-white underline font-mono"
              >
                변경
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {itinerary.preferences.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 px-3 py-1.5 rounded-md text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-xs">
            <Tag className="w-3.5 h-3.5" />
            <span>AI 맞춤형 취향 분석 반영</span>
          </div>
        </div>
      </div>
    </div>
  );
};
