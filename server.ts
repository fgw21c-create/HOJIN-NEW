import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', serverTime: new Date().toISOString() });
  });

  // 2. Real-time traffic status endpoint
  app.get('/api/traffic/realtime', (req, res) => {
    const city = (req.query.city as string) || '교토';
    
    // Simulate real-time transit line updates with dynamic arrival counters
    const nowMins = new Date().getMinutes();
    
    res.json({
      city,
      updatedAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      lines: [
        {
          id: 'jr-sanin',
          name: 'JR 산인본선 (사가노선)',
          type: 'train',
          status: '정시',
          statusColor: 'green',
          delayMinutes: 0,
          crowdingLevel: '여유',
          nextArrivalMins: Math.max(1, (10 - (nowMins % 10))),
          coveredByJRPass: true,
          notice: '전 구간 정시 운행 중 (JR 패스 적용)'
        },
        {
          id: 'kyoto-subway-karasuma',
          name: '교토 시영 지하철 카라스마선',
          type: 'subway',
          status: '정시',
          statusColor: 'green',
          delayMinutes: 0,
          crowdingLevel: '보통',
          nextArrivalMins: Math.max(1, (6 - (nowMins % 6))),
          coveredByJRPass: false,
          notice: '교토역 - 카라스마오이케 정시 운행'
        },
        {
          id: 'kyoto-subway-tozai',
          name: '교토 시영 지하철 도자이선',
          type: 'subway',
          status: '정시',
          statusColor: 'green',
          delayMinutes: 0,
          crowdingLevel: '여유',
          nextArrivalMins: Math.max(1, (7 - (nowMins % 7))),
          coveredByJRPass: false,
          notice: '니조조마에 - 산죠 정시 운행'
        },
        {
          id: 'bus-206',
          name: '교토 시버스 206번 (기요미즈데라/교토역)',
          type: 'bus',
          status: '3분 지연',
          statusColor: 'yellow',
          delayMinutes: 3,
          crowdingLevel: '혼잡',
          nextArrivalMins: Math.max(1, (5 - (nowMins % 5))),
          coveredByJRPass: false,
          notice: '시조 도로 정체로 약 3분 서행 운행 중'
        },
        {
          id: 'bus-205',
          name: '교토 시버스 205번 (금각사/아라시야마)',
          type: 'bus',
          status: '정시',
          statusColor: 'green',
          delayMinutes: 0,
          crowdingLevel: '보통',
          nextArrivalMins: Math.max(1, (8 - (nowMins % 8))),
          coveredByJRPass: false,
          notice: '정류장 승하차 원활'
        }
      ]
    });
  });

  // 3. Geolocation nearest station endpoint
  app.get('/api/location/nearest-station', (req, res) => {
    const lat = parseFloat(req.query.lat as string) || 35.0116;
    const lng = parseFloat(req.query.lng as string) || 135.7681;

    // Standard reference stations in Kyoto
    const stations = [
      {
        stationName: '교토역 (Kyoto Station)',
        lat: 34.9858,
        lng: 135.7588,
        type: 'train' as const,
        lines: ['JR 도카이도선', 'JR 산인선', 'JR 나라선', '지하철 카라스마선'],
        nextArrivals: [
          { line: 'JR 산인선 (아라시야마행)', destination: '사가아라시야마', arrivalTimeMins: 3, status: '정시 (JR패스)' },
          { line: 'JR 나라선 (후시미이나리행)', destination: '나라', arrivalTimeMins: 6, status: '정시 (JR패스)' },
          { line: '교토 시버스 206번', destination: '기요미즈데라', arrivalTimeMins: 4, status: '보통' }
        ]
      },
      {
        stationName: '시조 가와라마치역 / 기온시조역',
        lat: 35.0037,
        lng: 135.7689,
        type: 'subway' as const,
        lines: ['한큐 교토선', '게이한 본선', '교토 시버스 207/205/206번'],
        nextArrivals: [
          { line: '시버스 207번', destination: '기요미즈데라/고조자카', arrivalTimeMins: 2, status: '정시' },
          { line: '게이한 본선', destination: '후시미이나리/오사카', arrivalTimeMins: 5, status: '원활' }
        ]
      },
      {
        stationName: '니조조마에역 (니조성)',
        lat: 35.0135,
        lng: 135.7505,
        type: 'subway' as const,
        lines: ['지하철 도자이선', '교토 시버스 9/50/101번'],
        nextArrivals: [
          { line: '지하철 도자이선', destination: '카라스마오이케/산죠', arrivalTimeMins: 4, status: '정시' },
          { line: '시버스 9번', destination: '교토역', arrivalTimeMins: 7, status: '원활' }
        ]
      },
      {
        stationName: 'JR 사가아라시야마역',
        lat: 35.0182,
        lng: 135.6812,
        type: 'train' as const,
        lines: ['JR 산인본선', '란덴 아라시야마선'],
        nextArrivals: [
          { line: 'JR 산인본선', destination: '교토역 직행', arrivalTimeMins: 5, status: '정시 (JR패스)' }
        ]
      }
    ];

    // Compute approximate distance in meters
    const sorted = stations.map((st) => {
      const dLat = (st.lat - lat) * 111000;
      const dLng = (st.lng - lng) * 91000;
      const distMeters = Math.round(Math.sqrt(dLat * dLat + dLng * dLng));
      const walkMins = Math.max(1, Math.round(distMeters / 80));
      return {
        ...st,
        distanceMeters: distMeters,
        walkMinutes: walkMins,
        recommendedRouteToFirstSpot: {
          totalTimeMins: walkMins + 12,
          totalCostJPY: 230,
          stepsSummary: `현재 위치 -> ${st.stationName}까지 도보 ${walkMins}분 -> 대중교통 이용`
        }
      };
    }).sort((a, b) => a.distanceMeters - b.distanceMeters);

    res.json({
      nearest: sorted[0],
      alternatives: sorted.slice(1, 3)
    });
  });

  // 4. AI Itinerary Generation endpoint using Gemini
  app.post('/api/itinerary/generate', async (req, res) => {
    try {
      const { destination = '일본, 교토', daysCount = 3, preferences = ['#역사', '#미식', '#젠_Zen'], transportType = 'JR 레일 패스' } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Fallback response if no API Key
        return res.json({
          source: 'fallback',
          message: 'Gemini API Key가 설정되지 않아 고품질 커스텀 일정 템플릿으로 생성되었습니다.',
          itinerary: generateFallbackItinerary(destination, daysCount, preferences, transportType)
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const prompt = `You are an expert travel planner. Create a highly detailed travel itinerary in Korean for destination "${destination}".
Days: ${daysCount} days.
Transport preference: ${transportType}.
User Interests/Preferences: ${preferences.join(', ')}.

Return a JSON object conforming strictly to this schema:
{
  "id": string,
  "destination": "${destination}",
  "subtitle": string (aesthetic 1-2 sentence description in Korean),
  "startDate": "10월 12일",
  "endDate": "15일",
  "durationDays": "${daysCount - 1}박 ${daysCount}일 일정",
  "transportName": "${transportType}",
  "transportBenefit": "전 구간 무제한 이용 및 실시간 최적화",
  "preferences": ${JSON.stringify(preferences)},
  "matchScore": number (88 to 98),
  "days": [
    {
      "dayNumber": number (1 to ${daysCount}),
      "dateStr": string (e.g. "10월 12일 (1일차)"),
      "themeTitle": string (e.g. "전통과 맛의 발견"),
      "spots": [
        {
          "id": string,
          "title": string,
          "time": string (e.g. "09:30 AM"),
          "category": string (uppercase e.g. "HISTORIC SITE", "GASTRONOMY", "SPIRITUAL", "NATURE", "CULTURE"),
          "imageUrl": string (high quality Unsplash image URL),
          "description": string (detailed 2 sentence Korean description),
          "duration": string (e.g. "2시간 소요"),
          "cost": string (e.g. "800 JPY"),
          "locationName": string,
          "coordinates": { "lat": number, "lng": number },
          "transitToNext": {
            "mode": "bus" | "train" | "subway" | "walk" | "taxi",
            "lineName": string,
            "departureStop": string,
            "arrivalStop": string,
            "durationMinutes": number,
            "costJPY": number,
            "coveredByJRPass": boolean,
            "realtimeStatus": {
              "status": "on_time" | "delayed" | "smooth",
              "statusText": string,
              "nextDepartureInMins": number,
              "crowdingLevel": "여유" | "보통" | "혼잡"
            },
            "walkingMinutesToStop": number,
            "routeInstructions": [string, string]
          }
        }
      ]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return res.json({
          source: 'gemini',
          itinerary: parsed
        });
      }

      res.json({
        source: 'fallback',
        itinerary: generateFallbackItinerary(destination, daysCount, preferences, transportType)
      });
    } catch (err: any) {
      console.error('Error generating itinerary:', err);
      res.json({
        source: 'fallback',
        error: err.message,
        itinerary: generateFallbackItinerary(
          req.body.destination || '일본, 교토',
          req.body.daysCount || 3,
          req.body.preferences || ['#역사', '#미식'],
          req.body.transportType || 'JR 레일 패스'
        )
      });
    }
  });

  // Serve Vite in dev or static files in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TripPlan server active at http://0.0.0.0:${PORT}`);
  });
}

function generateFallbackItinerary(
  destination: string,
  daysCount: number,
  preferences: string[],
  transportType: string
) {
  return {
    id: `custom-${Date.now()}`,
    destination: destination || '일본, 교토',
    subtitle: `${destination}에서 경험하는 완벽한 동선과 취향 맞춤 여행 코스입니다. 실시간 교통상황과 주위 정류장 정보를 함께 안내합니다.`,
    startDate: '10월 12일',
    endDate: '15일',
    durationDays: `${daysCount - 1}박 ${daysCount}일 일정`,
    transportName: transportType || 'JR 레일 패스',
    transportBenefit: '전 구간 무제한 이용 및 실시간 최적화',
    preferences: preferences.length ? preferences : ['#역사', '#미식', '#젠_Zen'],
    matchScore: 95,
    days: Array.from({ length: daysCount }).map((_, idx) => ({
      dayNumber: idx + 1,
      dateStr: `10월 ${12 + idx}일 (${idx + 1}일차)`,
      themeTitle: idx === 0 ? '전통과 맛의 발견' : idx === 1 ? '숲과 고요의 수묵화' : '도시와 자연의 정취',
      spots: [
        {
          id: `spot-${idx + 1}-1`,
          title: idx === 0 ? '니조성 (별궁)' : idx === 1 ? '아라시야마 대나무 숲' : '후시미 이나리 신사',
          time: '09:30 AM',
          category: 'HISTORIC SITE',
          imageUrl: idx === 0 
            ? 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80'
            : idx === 1
            ? 'https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&w=1200&q=80'
            : 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1200&q=80',
          description: '에도 시대의 웅장한 역사와 예술적 섬세함을 사계절 정원 풍경과 함께 직관적으로 감상하세요.',
          duration: '2시간 소요',
          cost: '800 JPY',
          locationName: `${destination} 명소 1번지`,
          coordinates: { lat: 35.0142, lng: 135.7482 },
          transitToNext: {
            mode: 'subway' as const,
            lineName: '교토 시영 지하철 도자이선',
            departureStop: '니조조마에역',
            arrivalStop: '카라스마오이케역',
            durationMinutes: 15,
            costJPY: 220,
            coveredByJRPass: false,
            realtimeStatus: {
              status: 'on_time' as const,
              statusText: '정시 운행 중',
              nextDepartureInMins: 3,
              crowdingLevel: '여유' as const
            },
            walkingMinutesToStop: 3,
            routeInstructions: ['역 1번 출구 이용 (도보 3분)', '지하철 탑승 (2분)']
          }
        },
        {
          id: `spot-${idx + 1}-2`,
          title: idx === 0 ? '니시키 시장 미식 투어' : idx === 1 ? '킨카쿠지 (금각사)' : '우지 전통 말차 체험',
          time: '12:30 PM',
          category: 'GASTRONOMY',
          imageUrl: idx === 0
            ? 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80'
            : idx === 1
            ? 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80'
            : 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
          description: '현지 전통 재료와 정갈한 신선한 미식을 경험하는 최고의 감성 스팟입니다.',
          duration: '1.5시간 소요',
          cost: '1,200 JPY',
          locationName: `${destination} 중심 미식거리`,
          coordinates: { lat: 35.005, lng: 135.7648 }
        }
      ]
    }))
  };
}

startServer();
