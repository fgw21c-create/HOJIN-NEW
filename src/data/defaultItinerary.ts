import { ItineraryData } from '../types';

export const DEFAULT_KYOTO_ITINERARY: ItineraryData = {
  id: 'kyoto-zen-pass-01',
  destination: '일본, 교토',
  subtitle: '역사와 현대가 공존하는 천년의 수도 교토에서 고요한 젠 정신과 미식의 정수를 경험해 보세요. 당신의 취향에 맞춘 최적의 경로입니다.',
  startDate: '10월 12일',
  endDate: '15일',
  durationDays: '3박 4일 일정',
  transportName: 'JR 레일 패스',
  transportBenefit: '전 구간 무제한 이용',
  preferences: ['#역사', '#미식', '#젠_Zen'],
  matchScore: 94,
  days: [
    {
      dayNumber: 1,
      dateStr: '10월 12일 (1일차)',
      themeTitle: '전통과 맛의 발견',
      spots: [
        {
          id: 'spot-1-1',
          title: '니조성 (별궁)',
          time: '09:30 AM',
          category: 'HISTORIC SITE',
          imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
          description: '도쿠가와 이에야스의 교토 거처였던 이곳에서 꾀꼬리 소리가 나는 복도를 걸으며 에도 시대의 권위와 예술을 느껴보세요.',
          duration: '2시간 소요',
          cost: '800 JPY',
          locationName: '교토부 교토시 나카교구 니조조초 541',
          coordinates: { lat: 35.0142, lng: 135.7482 },
          transitToNext: {
            mode: 'subway',
            lineName: '교토 시영 지하철 도자이선',
            departureStop: '니조조마에역',
            arrivalStop: '카라스마오이케역 -> 도보',
            durationMinutes: 15,
            costJPY: 220,
            coveredByJRPass: false,
            realtimeStatus: {
              status: 'on_time',
              statusText: '정시 운행 중',
              nextDepartureInMins: 3,
              crowdingLevel: '여유'
            },
            walkingMinutesToStop: 3,
            routeInstructions: [
              '니조성 동문 출구에서 니조조마에역 1번 출구로 이동 (도보 3분)',
              '도자이선 롯쿠지 방향 탑승 (1정거장, 2분)',
              '카라스마오이케역 하차 후 니시키 시장 방면 5번 출구로 도보 8분'
            ]
          }
        },
        {
          id: 'spot-1-2',
          title: '니시키 시장 미식 투어',
          time: '12:30 PM',
          category: 'GASTRONOMY',
          imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
          description: '\'교토의 부엌\'이라 불리는 이곳에서 계절 식재료와 전통 간식들을 맛보며 현지인들의 활기찬 삶을 체험합니다.',
          duration: '1.5시간 소요',
          cost: '도보 이동 가능',
          locationName: '교토부 교토시 나카교구 니시키오오지',
          coordinates: { lat: 35.005, lng: 135.7648 },
          transitToNext: {
            mode: 'bus',
            lineName: '교토시 시시버스 207번 (기요미즈데라/기온 행)',
            departureStop: '시조카와라마치 정류장',
            arrivalStop: '고조자카 정류장',
            durationMinutes: 20,
            costJPY: 230,
            coveredByJRPass: false,
            realtimeStatus: {
              status: 'smooth',
              statusText: '도보 5분 + 버스 10분 (정시)',
              nextDepartureInMins: 4,
              crowdingLevel: '보통'
            },
            walkingMinutesToStop: 5,
            routeInstructions: [
              '니시키 시장 동쪽 출구에서 시조카와라마치 버스 정류장까지 도보 이동 (5분)',
              '교토 시버스 207번 탑승 (4정거장, 9분)',
              '고조자카 정류장 하차 후 기요미즈데라 참배길 언덕 도보 10분'
            ]
          }
        },
        {
          id: 'spot-1-3',
          title: '기요미즈데라 (청수사)',
          time: '03:30 PM',
          category: 'SPIRITUAL',
          imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
          description: '교토 시내를 한눈에 내려다볼 수 있는 대무대에서 석양을 기다리며 평온한 젠의 순간을 마주해 보세요.',
          duration: '2.5시간 소요',
          cost: '포토 스팟 / 400 JPY',
          locationName: '교토부 교토시 히가시야마구 기요미즈 1초메 294',
          coordinates: { lat: 34.9949, lng: 135.785 },
          transitToNext: {
            mode: 'bus',
            lineName: '교토 시버스 206번 (교토역 직행)',
            departureStop: '고조자카 정류장',
            arrivalStop: '교토역 버스터미널',
            durationMinutes: 18,
            costJPY: 230,
            coveredByJRPass: false,
            realtimeStatus: {
              status: 'on_time',
              statusText: '원활한 교통 흐름',
              nextDepartureInMins: 2,
              crowdingLevel: '여유'
            },
            walkingMinutesToStop: 8,
            routeInstructions: [
              '기요미즈데라 삼도(참배길)에서 고조자카 버스 정류장으로 하산 (도보 8분)',
              '206번 버스 탑승 (교토역 승강장 도착, 15분)'
            ]
          }
        }
      ]
    },
    {
      dayNumber: 2,
      dateStr: '10월 13일 (2일차)',
      themeTitle: '숲과 고요의 수묵화',
      spots: [
        {
          id: 'spot-2-1',
          title: '아라시야마 대나무 숲 (치쿠린)',
          time: '09:00 AM',
          category: 'NATURE',
          imageUrl: 'https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&w=1200&q=80',
          description: '울창한 대나무 스치는 바람 소리를 들으며 아침 산책을 즐겨보세요. 도게츠교 다리와 텐류지 정원도 함께 거닐 수 있습니다.',
          duration: '2.5시간 소요',
          cost: '무료 (텐류지 500 JPY)',
          locationName: '교토시 우쿄구 아라시야마',
          coordinates: { lat: 35.017, lng: 135.6713 },
          transitToNext: {
            mode: 'train',
            lineName: 'JR 산인본선 (JR 패스 적용)',
            departureStop: 'JR 사가아라시야마역',
            arrivalStop: 'JR 엔마치역 -> 버스 환승',
            durationMinutes: 25,
            costJPY: 0,
            coveredByJRPass: true,
            realtimeStatus: {
              status: 'on_time',
              statusText: 'JR 패스 무료 이용 대상',
              nextDepartureInMins: 5,
              crowdingLevel: '여유'
            },
            walkingMinutesToStop: 7,
            routeInstructions: [
              '치쿠린 산책로 끝에서 JR 사가아라시야마역으로 이동 (도보 7분)',
              'JR 산인본선 교토행 열차 탑승 (3정거장, 8분, JR 패스 무제한)',
              '엔마치역에서 교토시 버스 205번 환승하여 킨카쿠지미치 정류장 하차 (10분)'
            ]
          }
        },
        {
          id: 'spot-2-2',
          title: '킨카쿠지 (금각사)',
          time: '01:30 PM',
          category: 'HISTORIC SITE',
          imageUrl: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80',
          description: '연못 위에 찬란하게 빛나는 금빛 누각의 젠 정원을 감상합니다. 연못에 반사된 금각의 모습을 꼭 관찰해 보세요.',
          duration: '1.5시간 소요',
          cost: '500 JPY',
          locationName: '교토시 기타구 킨카쿠지초 1',
          coordinates: { lat: 35.0394, lng: 135.7292 },
          transitToNext: {
            mode: 'bus',
            lineName: '교토 시버스 59번 / 205번',
            departureStop: '킨카쿠지마에',
            arrivalStop: '시조카와라마치 / 기온',
            durationMinutes: 30,
            costJPY: 230,
            coveredByJRPass: false,
            realtimeStatus: {
              status: 'smooth',
              statusText: '정시 도착 예정',
              nextDepartureInMins: 6,
              crowdingLevel: '보통'
            },
            walkingMinutesToStop: 2,
            routeInstructions: [
              '금각사 정문 앞 버스 정류장에서 59번 또는 205번 탑승',
              '기온 상가/가와라마치 정류장 하차 (약 25분 소요)'
            ]
          }
        },
        {
          id: 'spot-2-3',
          title: '기온 거리 & 야사카 신사',
          time: '06:00 PM',
          category: 'CULTURE',
          imageUrl: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1200&q=80',
          description: '전통 게이샤 거리의 고즈넉한 등불 야경과 전통 차를 즐깁니다. 은은한 붉은 낭만이 펼쳐지는 야경 명소입니다.',
          duration: '2시간 소요',
          cost: '자유 관람',
          locationName: '교토시 히가시야마구 기온machi',
          coordinates: { lat: 35.0037, lng: 135.7772 }
        }
      ]
    },
    {
      dayNumber: 3,
      dateStr: '10월 14일 (3일차)',
      themeTitle: '붉은 토리이와 고즈넉한 다도',
      spots: [
        {
          id: 'spot-3-1',
          title: '후시미 이나리 신사',
          time: '08:30 AM',
          category: 'SPIRITUAL',
          imageUrl: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1200&q=80',
          description: '끝없이 펼쳐진 1만 개의 주홍빛 토리이 터널을 조용히 거닙니다. 이른 아침 햇살이 비치는 순간이 가장 아름답습니다.',
          duration: '2.5시간 소요',
          cost: '무료 관람',
          locationName: '교토시 후시미구 후카쿠사 야부노우치초 68',
          coordinates: { lat: 34.9671, lng: 135.7727 },
          transitToNext: {
            mode: 'train',
            lineName: 'JR 나라선 (JR 패스 적용)',
            departureStop: 'JR 이나리역',
            arrivalStop: 'JR 우지역',
            durationMinutes: 22,
            costJPY: 0,
            coveredByJRPass: true,
            realtimeStatus: {
              status: 'on_time',
              statusText: 'JR 패스 무료 이용 가능',
              nextDepartureInMins: 4,
              crowdingLevel: '여유'
            },
            walkingMinutesToStop: 2,
            routeInstructions: [
              '신사 정문 바로 앞 JR 이나리역 이동 (도보 2분)',
              'JR 나라선 나라 방향 보통열차 탑승 (6정거장, 18분)',
              'JR 우지역 하차 후 말차 거리 도보 5분'
            ]
          }
        },
        {
          id: 'spot-3-2',
          title: '우지 전통 말차 체험',
          time: '01:00 PM',
          category: 'GASTRONOMY',
          imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
          description: '일본 말차의 본고장 우지에서 정통 말차와 와가시 다도를 다룹니다. 우지천의 수려한 풍경을 바라보며 휴식하세요.',
          duration: '2시간 소요',
          cost: '1,500 JPY',
          locationName: '교토부 우지시 우지 렌게 12',
          coordinates: { lat: 34.8893, lng: 135.8078 }
        }
      ]
    }
  ]
};
