/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { Header } from './components/Header';
import { BentoSummary } from './components/BentoSummary';
import { NearestStationCard } from './components/NearestStationCard';
import { DaySelector } from './components/DaySelector';
import { TimelineItem } from './components/TimelineItem';
import { BottomActionBar } from './components/BottomActionBar';
import { RealtimeTrafficModal } from './components/RealtimeTrafficModal';
import { GenerateModal } from './components/GenerateModal';
import { RouteDetailModal } from './components/RouteDetailModal';
import { SavedTripsModal } from './components/SavedTripsModal';
import { DEFAULT_KYOTO_ITINERARY } from './data/defaultItinerary';
import { ItineraryData, NearestStation, UserLocation, Spot, TransitStep } from './types';

export default function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('tripplan_theme') === 'dark';
  });

  // Current Itinerary State
  const [itinerary, setItinerary] = useState<ItineraryData>(DEFAULT_KYOTO_ITINERARY);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);

  // Saved Trips
  const [savedTrips, setSavedTrips] = useState<ItineraryData[]>(() => {
    try {
      const saved = localStorage.getItem('tripplan_saved_trips');
      return saved ? JSON.parse(saved) : [DEFAULT_KYOTO_ITINERARY];
    } catch {
      return [DEFAULT_KYOTO_ITINERARY];
    }
  });
  const [savedNotification, setSavedNotification] = useState(false);

  // User Geolocation & Nearest Station
  const [userLocation, setUserLocation] = useState<UserLocation | null>({
    lat: 35.0116,
    lng: 135.7681,
    addressName: '교토 시내 (기본 위치)'
  });
  const [nearestStation, setNearestStation] = useState<NearestStation | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Modals state
  const [isTrafficModalOpen, setIsTrafficModalOpen] = useState(false);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);

  // Selected route modal
  const [selectedRouteSpot, setSelectedRouteSpot] = useState<Spot | null>(null);
  const [selectedRouteTransit, setSelectedRouteTransit] = useState<TransitStep | null>(null);
  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);

  // Mobile navigation tab
  const [activeMobileTab, setActiveMobileTab] = useState('home');

  // Handle Dark Mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('tripplan_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('tripplan_theme', 'light');
    }
  }, [darkMode]);

  // Fetch Nearest Station information
  const fetchNearestStation = async (lat: number, lng: number) => {
    try {
      const res = await fetch(`/api/location/nearest-station?lat=${lat}&lng=${lng}`);
      const data = await res.json();
      if (data.nearest) {
        setNearestStation(data.nearest);
      }
    } catch (e) {
      console.error('Failed to fetch nearest station:', e);
    }
  };

  // Detect GPS Location
  const handleDetectLocation = () => {
    setIsDetectingLocation(true);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setUserLocation({
            lat,
            lng,
            addressName: '현재 감지된 GPS 위치'
          });
          fetchNearestStation(lat, lng);
          setIsDetectingLocation(false);
        },
        (error) => {
          console.warn('Geolocation error or permission denied:', error);
          // Fallback to Kyoto default position
          const fallbackLat = 35.0037;
          const fallbackLng = 135.7689;
          setUserLocation({
            lat: fallbackLat,
            lng: fallbackLng,
            addressName: '교토 시조가와라마치 (위치 설정됨)',
            isSimulated: true
          });
          fetchNearestStation(fallbackLat, fallbackLng);
          setIsDetectingLocation(false);
        },
        { timeout: 8000 }
      );
    } else {
      setIsDetectingLocation(false);
    }
  };

  // Initial location fetch
  useEffect(() => {
    fetchNearestStation(35.0116, 135.7681);
  }, []);

  // Save current itinerary
  const handleSaveItinerary = () => {
    const exists = savedTrips.some(t => t.id === itinerary.id);
    let updated: ItineraryData[];
    if (exists) {
      updated = savedTrips.map(t => t.id === itinerary.id ? itinerary : t);
    } else {
      updated = [itinerary, ...savedTrips];
    }
    setSavedTrips(updated);
    localStorage.setItem('tripplan_saved_trips', JSON.stringify(updated));

    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  // Delete saved trip
  const handleDeleteTrip = (id: string) => {
    const updated = savedTrips.filter(t => t.id !== id);
    setSavedTrips(updated);
    localStorage.setItem('tripplan_saved_trips', JSON.stringify(updated));
  };

  const activeDay = itinerary.days[activeDayIndex] || itinerary.days[0];

  return (
    <div className="min-h-screen bg-background text-on-surface transition-colors duration-200 pb-36">
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onOpenGenerate={() => setIsGenerateModalOpen(true)}
        onOpenSaved={() => setIsSavedModalOpen(true)}
        onOpenTraffic={() => setIsTrafficModalOpen(true)}
        userLocation={userLocation}
        onDetectLocation={handleDetectLocation}
        isDetectingLocation={isDetectingLocation}
      />

      {/* Main Content Area */}
      <main className="pt-24 max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header Hero Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Compass className="w-4 h-4 text-black dark:text-white" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              CUSTOMIZED ITINERARY
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white mb-2 tracking-tight">
            {itinerary.destination}
          </h1>
          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
            {itinerary.subtitle}
          </p>
        </section>

        {/* Bento Grid Summary Cards */}
        <BentoSummary
          itinerary={itinerary}
          nearestStation={nearestStation}
          onOpenTraffic={() => setIsTrafficModalOpen(true)}
          onOpenGenerate={() => setIsGenerateModalOpen(true)}
          onSelectTransport={(name) => {
            setItinerary({ ...itinerary, transportName: name });
          }}
        />

        {/* GPS Location & Nearest Station Card */}
        <NearestStationCard
          nearestStation={nearestStation}
          userLocation={userLocation}
          onDetectLocation={handleDetectLocation}
          isDetecting={isDetectingLocation}
          firstSpotTitle={activeDay?.spots[0]?.title}
          onSelectRoute={() => {
            if (activeDay?.spots[0]?.transitToNext) {
              setSelectedRouteSpot(activeDay.spots[0]);
              setSelectedRouteTransit(activeDay.spots[0].transitToNext!);
              setIsRouteModalOpen(true);
            } else {
              setIsTrafficModalOpen(true);
            }
          }}
        />

        {/* Timeline Section */}
        <section>
          <DaySelector
            days={itinerary.days}
            activeDayIndex={activeDayIndex}
            onSelectDay={(idx) => setActiveDayIndex(idx)}
          />

          {/* Timeline Items List */}
          <div className="space-y-2">
            {activeDay?.spots.map((spot, idx) => (
              <TimelineItem
                key={spot.id || idx}
                spot={spot}
                isLast={idx === activeDay.spots.length - 1}
                onOpenRouteModal={(spotItem, transitItem) => {
                  setSelectedRouteSpot(spotItem);
                  setSelectedRouteTransit(transitItem);
                  setIsRouteModalOpen(true);
                }}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Floating Bar & Mobile Navigation */}
      <BottomActionBar
        matchScore={itinerary.matchScore || 94}
        onRegenerate={() => setIsGenerateModalOpen(true)}
        onSave={handleSaveItinerary}
        onOpenTraffic={() => setIsTrafficModalOpen(true)}
        onOpenSaved={() => setIsSavedModalOpen(true)}
        activeMobileTab={activeMobileTab}
        setActiveMobileTab={setActiveMobileTab}
        isSavedNotification={savedNotification}
      />

      {/* Modals */}
      <RealtimeTrafficModal
        isOpen={isTrafficModalOpen}
        onClose={() => setIsTrafficModalOpen(false)}
        nearestStation={nearestStation}
        userLocation={userLocation}
        onRefreshLocation={handleDetectLocation}
      />

      <GenerateModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        onItineraryGenerated={(newItinerary) => {
          setItinerary(newItinerary);
          setActiveDayIndex(0);
        }}
      />

      <SavedTripsModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedTrips={savedTrips}
        onSelectTrip={(trip) => {
          setItinerary(trip);
          setActiveDayIndex(0);
        }}
        onDeleteTrip={handleDeleteTrip}
      />

      <RouteDetailModal
        isOpen={isRouteModalOpen}
        onClose={() => setIsRouteModalOpen(false)}
        spot={selectedRouteSpot}
        transit={selectedRouteTransit}
      />
    </div>
  );
}
