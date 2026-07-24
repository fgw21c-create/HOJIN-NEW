import React, { useState } from 'react';
import { 
  MapPin, Utensils, Landmark, TreePine, Camera, Clock, 
  Wallet, Bus, Train, TramFront, Footprints, Car, ChevronDown, ChevronUp, AlertCircle, CheckCircle2 
} from 'lucide-react';
import { Spot, TransitStep } from '../types';

interface TimelineItemProps {
  spot: Spot;
  isLast: boolean;
  onOpenRouteModal?: (spot: Spot, transit: TransitStep) => void;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  spot,
  isLast,
  onOpenRouteModal
}) => {
  const [showTransitDetails, setShowTransitDetails] = useState(false);

  // Category Icon Resolver
  const getCategoryIcon = (category: string) => {
    switch (category.toUpperCase()) {
      case 'GASTRONOMY':
        return <Utensils className="w-3.5 h-3.5 text-white" />;
      case 'SPIRITUAL':
      case 'HISTORIC SITE':
        return <Landmark className="w-3.5 h-3.5 text-white" />;
      case 'NATURE':
        return <TreePine className="w-3.5 h-3.5 text-white" />;
      case 'CULTURE':
      default:
        return <MapPin className="w-3.5 h-3.5 text-white" />;
    }
  };

  // Transit Mode Icon Resolver
  const getTransitIcon = (mode: TransitStep['mode']) => {
    switch (mode) {
      case 'bus':
        return <Bus className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'train':
        return <Train className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'subway':
        return <TramFront className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'taxi':
        return <Car className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'walk':
      default:
        return <Footprints className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />;
    }
  };

  return (
    <div className="timeline-item relative pl-8 md:pl-10 mb-8">
      {/* Timeline Vertical Line Connector */}
      <div className="timeline-line"></div>

      {/* Circle Icon Badge */}
      <div className="absolute left-0 top-0 bg-black dark:bg-white w-6 h-6 rounded-full flex items-center justify-center text-white dark:text-black z-10 shadow-xs">
        {getCategoryIcon(spot.category)}
      </div>

      {/* Main Spot Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-6 bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden group transition-all duration-200 shadow-xs">
        {/* Image Box */}
        <div className="md:col-span-4 h-48 md:h-full min-h-[180px] relative overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <img
            src={spot.imageUrl}
            alt={spot.title}
            className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 bg-black/70 text-white px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md">
            {spot.category}
          </div>
        </div>

        {/* Spot Details */}
        <div className="md:col-span-8 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2 gap-2">
              <h3 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white">
                {spot.title}
              </h3>
              <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-400 shrink-0">
                {spot.time}
              </span>
            </div>

            <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-4">
              {spot.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-zinc-100 dark:border-zinc-800/80 pt-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>{spot.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-zinc-400" />
              <span>{spot.cost}</span>
            </div>
            {spot.locationName && (
              <div className="flex items-center gap-1 text-zinc-400 text-[11px]">
                <MapPin className="w-3 h-3" />
                <span className="truncate max-w-[200px]">{spot.locationName}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real-Time Transport Step to Next Spot */}
      {spot.transitToNext && (
        <div className="mt-3 ml-2 md:ml-4 bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl p-4 transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700 shadow-xs">
                {getTransitIcon(spot.transitToNext.mode)}
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {spot.transitToNext.lineName}
                  </span>

                  {spot.transitToNext.coveredByJRPass && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      JR 패스 무료
                    </span>
                  )}

                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {spot.transitToNext.realtimeStatus.statusText}
                  </span>
                </div>

                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-3">
                  <span>
                    출발: <strong className="text-zinc-700 dark:text-zinc-300">{spot.transitToNext.departureStop}</strong>
                  </span>
                  <span>➔</span>
                  <span>
                    도착: <strong className="text-zinc-700 dark:text-zinc-300">{spot.transitToNext.arrivalStop}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Price, Duration & Toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200/60 dark:border-zinc-800">
              <div className="text-right font-mono text-xs">
                <div className="font-bold text-zinc-900 dark:text-white">
                  약 {spot.transitToNext.durationMinutes}분 소요
                </div>
                <div className="text-zinc-500">
                  {spot.transitToNext.coveredByJRPass ? '0 JPY (패스)' : `${spot.transitToNext.costJPY} JPY`}
                </div>
              </div>

              <button
                onClick={() => setShowTransitDetails(!showTransitDetails)}
                className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                title="상세 경로 안내"
              >
                {showTransitDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Expandable Step-by-step route */}
          {showTransitDetails && (
            <div className="mt-3 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/80 text-xs text-zinc-600 dark:text-zinc-300 space-y-1.5">
              <div className="font-mono font-bold text-zinc-500 uppercase text-[10px] mb-1">
                STEP-BY-STEP ROUTE GUIDANCE (실시간 상세 동선)
              </div>
              {spot.transitToNext.routeInstructions.map((ins, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="font-mono text-zinc-400 font-bold">{i + 1}.</span>
                  <span>{ins}</span>
                </div>
              ))}

              <div className="pt-2 mt-2 flex justify-end">
                <button
                  onClick={() => onOpenRouteModal && onOpenRouteModal(spot, spot.transitToNext!)}
                  className="text-xs font-bold text-black dark:text-white underline hover:opacity-80"
                >
                  실시간 노선 지도 & 대체 수단 비교
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
