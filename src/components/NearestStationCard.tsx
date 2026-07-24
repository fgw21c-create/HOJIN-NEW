import React from 'react';
import { MapPin, Navigation, Clock, Bus, Train, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import { NearestStation, UserLocation } from '../types';

interface NearestStationCardProps {
  nearestStation: NearestStation | null;
  userLocation: UserLocation | null;
  onDetectLocation: () => void;
  isDetecting: boolean;
  firstSpotTitle?: string;
  onSelectRoute?: () => void;
}

export const NearestStationCard: React.FC<NearestStationCardProps> = ({
  nearestStation,
  userLocation,
  onDetectLocation,
  isDetecting,
  firstSpotTitle = '니조성 (별궁)',
  onSelectRoute
}) => {
  return (
    <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 md:p-6 mb-10 transition-colors shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-black dark:bg-white text-white dark:text-black">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
              <span>내 위치 기준 가장 가까운 정류장 & 추천 경로</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                GPS LIVE
              </span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {userLocation?.addressName || '교토 시내 현재 위치 (실시간 위치 자동 감지)'}
            </p>
          </div>
        </div>

        <button
          onClick={onDetectLocation}
          disabled={isDetecting}
          className="self-start sm:self-center flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all active:scale-95"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isDetecting ? 'animate-spin' : ''}`} />
          <span>{isDetecting ? '위치 업데이트 중...' : '위치 재감지'}</span>
        </button>
      </div>

      {nearestStation ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Station Main Info */}
          <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl p-4 border border-zinc-200/60 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-bold text-zinc-500 uppercase">NEAREST STOP</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Navigation className="w-3 h-3" />
                  도보 {nearestStation.walkMinutes}분 ({nearestStation.distanceMeters}m)
                </span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                {nearestStation.stationName}
              </h4>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {nearestStation.lines.map((ln, i) => (
                  <span key={i} className="text-[11px] font-medium px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {ln}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">추천 이동: </span>
              {nearestStation.recommendedRouteToFirstSpot?.stepsSummary}
            </div>
          </div>

          {/* Live Arrival Board */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-zinc-500 uppercase block mb-3">
                LIVE ARRIVAL SCHEDULE (실시간 도차 예정)
              </span>

              <div className="space-y-2.5">
                {nearestStation.nextArrivals.map((arr, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900">
                    <div className="flex items-center gap-2.5">
                      {arr.line.includes('버스') ? (
                        <Bus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <Train className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      )}
                      <div>
                        <div className="text-xs font-bold text-zinc-900 dark:text-white">
                          {arr.line}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          종점: {arr.destination}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {arr.arrivalTimeMins}분 후 도착
                      </div>
                      <div className="text-[10px] text-zinc-500 font-medium">
                        {arr.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                목적지: {firstSpotTitle} (총 약 15분, 230 JPY)
              </span>

              <button
                onClick={onSelectRoute}
                className="text-xs font-bold text-black dark:text-white hover:underline flex items-center gap-1"
              >
                <span>상세 경로 지도 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-6 text-center text-zinc-500 text-sm">
          위치 정보를 불러오는 중입니다...
        </div>
      )}
    </div>
  );
};
