import React, { useState } from 'react';
import { X, Sparkles, MapPin, Calendar, Train, Tag, Check } from 'lucide-react';
import { ItineraryData } from '../types';

interface GenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onItineraryGenerated: (itinerary: ItineraryData) => void;
}

const PRESET_PREFERENCES = [
  '#역사', '#미식', '#젠_Zen', '#쇼핑', '#자연', '#힐링', '#문화', '#카페'
];

export const GenerateModal: React.FC<GenerateModalProps> = ({
  isOpen,
  onClose,
  onItineraryGenerated
}) => {
  const [destination, setDestination] = useState('일본, 교토');
  const [daysCount, setDaysCount] = useState(3);
  const [transportType, setTransportType] = useState('JR 레일 패스');
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>(['#역사', '#미식', '#젠_Zen']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');

  if (!isOpen) return null;

  const togglePreference = (tag: string) => {
    if (selectedPreferences.includes(tag)) {
      setSelectedPreferences(selectedPreferences.filter(t => t !== tag));
    } else {
      setSelectedPreferences([...selectedPreferences, tag]);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setProgressMsg('AI가 최적 동선과 실시간 대중교통 노선을 계산하는 중입니다...');

    try {
      const response = await fetch('/api/itinerary/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          daysCount,
          preferences: selectedPreferences,
          transportType
        })
      });

      const data = await response.json();
      if (data.itinerary) {
        onItineraryGenerated(data.itinerary);
        onClose();
      }
    } catch (err) {
      console.error('Failed to generate itinerary:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                AI 맞춤형 여행 일정 생성
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                목적지와 취향을 기반으로 가장 완벽한 경로와 실시간 요금/시간표를 생성합니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isGenerating}
            className="p-2 rounded-lg text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="space-y-4 text-left">
          {/* Destination */}
          <div>
            <label className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
              여행 목적지 (DESTINATION)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="예: 일본, 교토 / 도쿄 / 오사카 / 제주도"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />
            </div>
          </div>

          {/* Days */}
          <div>
            <label className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
              여행 일수 (DURATION)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 3, 4, 5].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDaysCount(d)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    daysCount === d
                      ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {d - 1}박 {d}일
                </button>
              ))}
            </div>
          </div>

          {/* Transport Pass */}
          <div>
            <label className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
              이용 대중교통 패스 (TRANSPORT PASS)
            </label>
            <select
              value={transportType}
              onChange={(e) => setTransportType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white text-sm font-medium focus:outline-none"
            >
              <option value="JR 레일 패스">JR 레일 패스 (전 구간 철도 무제한)</option>
              <option value="교토 지하철/버스 1일 패스">교토 시영 지하철/버스 패스</option>
              <option value="한큐/게이한 투어리스트 패스">한큐/게이한 투어리스트 패스</option>
              <option value="ICOCA / Suica 교통카드">ICOCA / Suica 교통카드 (실시간 요금)</option>
            </select>
          </div>

          {/* Preference Chips */}
          <div>
            <label className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase block mb-1.5">
              여행 스타일 & 취향 (PREFERENCES)
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_PREFERENCES.map((tag) => {
                const isSelected = selectedPreferences.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => togglePreference(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                      isSelected
                        ? 'bg-black dark:bg-white text-white dark:text-black'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          {isGenerating ? (
            <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-center">
              <div className="inline-block w-5 h-5 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {progressMsg}
              </p>
            </div>
          ) : (
            <button
              onClick={handleGenerate}
              className="w-full py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold text-sm hover:opacity-90 transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI 일정 생성하기</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
