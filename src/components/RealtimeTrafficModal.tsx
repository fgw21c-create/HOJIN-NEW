import React, { useState, useEffect } from 'react';
import { X, Navigation, RefreshCw, Bus, Train, TramFront, AlertTriangle, CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react';
import { NearestStation, UserLocation } from '../types';

interface RealtimeTrafficModalProps {
  isOpen: boolean;
  onClose: () => void;
  nearestStation: NearestStation | null;
  userLocation: UserLocation | null;
  onRefreshLocation: () => void;
}

interface TrafficLine {
  id: string;
  name: string;
  type: 'train' | 'subway' | 'bus';
  status: string;
  statusColor: string;
  delayMinutes: number;
  crowdingLevel: string;
  nextArrivalMins: number;
  coveredByJRPass: boolean;
  notice: string;
}

export const RealtimeTrafficModal: React.FC<RealtimeTrafficModalProps> = ({
  isOpen,
  onClose,
  nearestStation,
  userLocation,
  onRefreshLocation
}) => {
  const [trafficData, setTrafficData] = useState<{ updatedAt: string; lines: TrafficLine[] }>({
    updatedAt: '',
    lines: []
  });
  const [loading, setLoading] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'train' | 'subway' | 'bus'>('all');

  const fetchTrafficData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/traffic/realtime?city=교토');
      const data = await res.json();
      setTrafficData({
        updatedAt: data.updatedAt || new Date().toLocaleTimeString('ko-KR'),
        lines: data.lines || []
      });
    } catch (e) {
      console.error('Failed to fetch realtime traffic:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchTrafficData();
      const interval = setInterval(fetchTrafficData, 15000); // refresh every 15s
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredLines = trafficData.lines.filter(
    line => selectedFilter === 'all' || line.type === selectedFilter
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 md:p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <span>실시간 대중교통 모니터링 (교토)</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  LIVE 15s
                </span>
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                실시간 운행 상태, 지연 정보, 혼잡도 및 요금을 실시간으로 업데이트합니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 md:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Geolocation Section */}
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-zinc-500 uppercase">
                GPS CURRENT LOCATION & NEAREST STOP
              </span>
              <button
                onClick={onRefreshLocation}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>위치 업데이트</span>
              </button>
            </div>

            {nearestStation ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <div>
                  <div className="text-xs text-zinc-500">현재 감지 위치</div>
                  <div className="text-sm font-bold text-zinc-900 dark:text-white">
                    {userLocation?.addressName || '교토 시내 위치'}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-zinc-500">가장 가까운 정류장</div>
                  <div className="text-sm font-bold text-zinc-900 dark:text-white">
                    {nearestStation.stationName} (도보 {nearestStation.walkMinutes}분, {nearestStation.distanceMeters}m)
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-zinc-500">위치 데이터를 탐색 중입니다...</div>
            )}
          </div>

          {/* Filter Tabs & Refresh */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-1.5">
              {[
                { id: 'all', label: '전체 노선' },
                { id: 'train', label: 'JR 철도' },
                { id: 'subway', label: '지하철' },
                { id: 'bus', label: '시내버스' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedFilter === tab.id
                      ? 'bg-black dark:bg-white text-white dark:text-black'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
              <span>최종 동기화: {trafficData.updatedAt || '방금 전'}</span>
              <button
                onClick={fetchTrafficData}
                disabled={loading}
                className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Realtime Lines Status List */}
          <div className="space-y-3">
            {filteredLines.map(line => (
              <div
                key={line.id}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121318] hover:border-zinc-300 transition-colors shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    {line.type === 'bus' ? (
                      <Bus className="w-5 h-5 text-blue-600" />
                    ) : line.type === 'subway' ? (
                      <TramFront className="w-5 h-5 text-purple-600" />
                    ) : (
                      <Train className="w-5 h-5 text-emerald-600" />
                    )}

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                          {line.name}
                        </h4>
                        {line.coveredByJRPass && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                            JR PASS
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {line.notice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="text-right">
                      <div className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>다음 차량: {line.nextArrivalMins}분 후</span>
                      </div>
                      <div className="text-[11px] text-zinc-500 flex items-center justify-end gap-1 mt-0.5">
                        <Users className="w-3 h-3" />
                        <span>혼잡도: {line.crowdingLevel}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded text-xs font-bold ${
                        line.delayMinutes > 0
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {line.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold text-xs hover:opacity-90 transition-opacity"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
