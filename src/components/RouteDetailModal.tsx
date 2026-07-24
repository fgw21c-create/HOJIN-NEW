import React from 'react';
import { X, Navigation, Bus, Train, TramFront, Footprints, Clock, Wallet, MapPin, CheckCircle2 } from 'lucide-react';
import { Spot, TransitStep } from '../types';

interface RouteDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  spot: Spot | null;
  transit: TransitStep | null;
}

export const RouteDetailModal: React.FC<RouteDetailModalProps> = ({
  isOpen,
  onClose,
  spot,
  transit
}) => {
  if (!isOpen || !spot || !transit) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                실시간 이동 경로 상세 안내
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {spot.title} ➔ 다음 목적지 이동 경로
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="py-4 space-y-4">
          {/* Summary Box */}
          <div className="bg-zinc-50 dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
            <div>
              <span className="text-xs font-mono font-bold text-zinc-500 uppercase">LINE & ROUTE</span>
              <h4 className="font-bold text-base text-zinc-900 dark:text-white mt-0.5">
                {transit.lineName}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                승차: {transit.departureStop} ➔ 하차: {transit.arrivalStop}
              </p>
            </div>

            <div className="text-right font-mono">
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                약 {transit.durationMinutes}분
              </div>
              <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                {transit.coveredByJRPass ? '무료 (JR패스)' : `${transit.costJPY} JPY`}
              </div>
            </div>
          </div>

          {/* Realtime Status Alert */}
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>실시간 운행 상태: {transit.realtimeStatus.statusText}</span>
            </span>
            <span className="font-mono font-bold">
              다음 차: {transit.realtimeStatus.nextDepartureInMins}분 후
            </span>
          </div>

          {/* Step-by-Step Directions */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-zinc-500 uppercase block">
              STEP-BY-STEP DIRECTIONS
            </span>

            <div className="space-y-2">
              {transit.routeInstructions.map((ins, i) => (
                <div key={i} className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-200 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-black dark:bg-white text-white dark:text-black font-mono font-bold flex items-center justify-center shrink-0 text-[10px]">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{ins}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold text-xs"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
