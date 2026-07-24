export interface Spot {
  id: string;
  title: string;
  time: string;
  category: string; // e.g., 'HISTORIC SITE', 'GASTRONOMY', 'SPIRITUAL', 'CULTURE', 'SHOPPING'
  imageUrl: string;
  description: string;
  duration: string;
  cost: string;
  locationName: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  transitToNext?: TransitStep;
}

export interface TransitStep {
  mode: 'bus' | 'train' | 'subway' | 'walk' | 'taxi';
  lineName: string;
  departureStop: string;
  arrivalStop: string;
  durationMinutes: number;
  costJPY: number;
  coveredByJRPass: boolean;
  realtimeStatus: {
    status: 'on_time' | 'delayed' | 'crowded' | 'smooth';
    statusText: string;
    delayMinutes?: number;
    nextDepartureInMins: number;
    crowdingLevel: '여유' | '보통' | '혼잡';
  };
  walkingMinutesToStop: number;
  routeInstructions: string[];
}

export interface DayItinerary {
  dayNumber: number;
  dateStr: string;
  themeTitle: string;
  spots: Spot[];
}

export interface ItineraryData {
  id: string;
  destination: string; // e.g. "일본, 교토"
  subtitle: string;
  startDate: string;
  endDate: string;
  durationDays: string; // e.g. "3박 4일 일정"
  transportName: string; // e.g. "JR 레일 패스"
  transportBenefit: string; // e.g. "전 구간 무제한 이용"
  preferences: string[]; // e.g. ["#역사", "#미식", "#젠_Zen"]
  matchScore: number; // e.g. 94
  days: DayItinerary[];
}

export interface NearestStation {
  stationName: string;
  lines: string[];
  distanceMeters: number;
  walkMinutes: number;
  type: 'subway' | 'bus' | 'train';
  nextArrivals: {
    line: string;
    destination: string;
    arrivalTimeMins: number;
    status: string;
  }[];
  recommendedRouteToFirstSpot?: {
    totalTimeMins: number;
    totalCostJPY: number;
    stepsSummary: string;
  };
}

export interface UserLocation {
  lat: number;
  lng: number;
  addressName?: string;
  isSimulated?: boolean;
}
