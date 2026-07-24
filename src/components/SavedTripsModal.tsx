import React from 'react';
import { X, Bookmark, Calendar, MapPin, ArrowRight, Trash2 } from 'lucide-react';
import { ItineraryData } from '../types';

interface SavedTripsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedTrips: ItineraryData[];
  onSelectTrip: (trip: ItineraryData) => void;
  onDeleteTrip: (id: string) => void;
}

export const SavedTripsModal: React.FC<SavedTripsModalProps> = ({
  isOpen,
  onClose,
  savedTrips,
  onSelectTrip,
  onDeleteTrip
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                저장된 여행 일정 목록
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                보관 중인 custom 일정 및 확정된 일정을 불러옵니다.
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
        <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {savedTrips.length === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-sm">
              저장된 일정이 없습니다. 일정을 생성 후 '확정 및 저장'을 눌러주세요.
            </div>
          ) : (
            savedTrips.map((trip) => (
              <div
                key={trip.id}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 hover:border-black dark:hover:border-white transition-all flex items-center justify-between group"
              >
                <div>
                  <h4 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-zinc-500" />
                    <span>{trip.destination}</span>
                  </h4>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-3 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {trip.durationDays}
                    </span>
                    <span>패스: {trip.transportName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onSelectTrip(trip);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-black dark:bg-white text-white dark:text-black font-bold text-xs hover:opacity-90 transition-opacity flex items-center gap-1"
                  >
                    <span>불러오기</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onDeleteTrip(trip.id)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 transition-colors"
                    title="일정 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
