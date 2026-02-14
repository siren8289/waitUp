import { User, Smartphone, MapPin, Search, Calendar, Menu, Bell, Globe, Lock, CircleHelp, MessageCircle, AlertTriangle, Share2, ArrowRight, Check, X } from 'lucide-react';

export const currentUser = {
  name: "정예림",
  email: "yerim.jung@example.com",
  profileImage: null // Placeholder for now
};

export const queueData = {
  currentWaitNumber: "A-027",
  myPartySize: 2,
  estimatedWaitTime: "약 18분",
  teamsAhead: 5,
  storeName: "런던 베이글 뮤지엄",
  storeLocation: "서울시 강남구 도산대로 123",
  participants: [
    { name: "예림", status: "대기중" },
    { name: "민수", status: "대기중" },
  ]
};

export const stores = [
  {
    id: 1,
    name: "런던 베이글 뮤지엄",
    category: "음식점",
    rating: 4.8,
    reviewCount: 1240,
    status: "영업중",
    distance: "150m",
    waitTime: "45분 대기",
    teamsWaiting: 24,
    image: "https://images.unsplash.com/photo-1685040235380-a42a129ade4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NzA5Mzg1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isFavorite: true,
    description: "매일 아침 갓 구운 베이글과 신선한 크림치즈를 즐길 수 있는 곳입니다.",
    visitCount: 3,
    avgWaitTime: "평균 40분"
  },
  {
    id: 2,
    name: "블루보틀 역삼",
    category: "카페",
    rating: 4.6,
    reviewCount: 890,
    status: "영업중",
    distance: "320m",
    waitTime: "15분 대기",
    teamsWaiting: 8,
    image: "https://images.unsplash.com/photo-1739723745132-97df9db49db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc3MDg3MjU3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isFavorite: false,
    description: "정성스럽게 내린 드립 커피와 미니멀한 공간에서의 휴식.",
    visitCount: 0,
    avgWaitTime: "평균 15분"
  },
  {
    id: 3,
    name: "다운타우너 버거",
    category: "음식점",
    rating: 4.7,
    reviewCount: 2100,
    status: "영업중",
    distance: "500m",
    waitTime: "30분 대기",
    teamsWaiting: 15,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBhbmQlMjBmcmllc3xlbnwxfHx8fDE3NzA5NDk0MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isFavorite: true,
    description: "육즙 가득한 프리미엄 수제 버거 전문점.",
    visitCount: 5,
    avgWaitTime: "평균 35분"
  },
  {
    id: 4,
    name: "스시 오마카세 젠",
    category: "음식점",
    rating: 4.9,
    reviewCount: 150,
    status: "영업중",
    distance: "800m",
    waitTime: "예약 마감",
    teamsWaiting: 0,
    image: "https://images.unsplash.com/photo-1664882589261-498d42a9ad44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXRlfGVufDF8fHx8MTc3MDk1MTY2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isFavorite: false,
    description: "신선한 제철 재료로 선보이는 정통 스시 오마카세.",
    visitCount: 1,
    avgWaitTime: "예약제"
  },
  {
    id: 5,
    name: "서울 아산 내과",
    category: "병원",
    rating: 4.5,
    reviewCount: 56,
    status: "진료중",
    distance: "1.2km",
    waitTime: "20분 대기",
    teamsWaiting: 7,
    image: "figma:asset/f6e99011f100876c822ffd7b61f7c4624590aec4.png", // Fallback to map/abstract
    isFavorite: false,
    description: "친절하고 정확한 진료를 약속드립니다.",
    visitCount: 2,
    avgWaitTime: "평균 20분"
  },
  {
    id: 6,
    name: "차홍룸 강남점",
    category: "미용실",
    rating: 4.8,
    reviewCount: 430,
    status: "영업중",
    distance: "600m",
    waitTime: "예약 가능",
    teamsWaiting: 0,
    image: "figma:asset/7bdaeb59c14827bc2bf2d1e02bf046468dcce467.png",
    isFavorite: true,
    description: "당신만의 아름다움을 찾아드리는 프리미엄 헤어 살롱.",
    visitCount: 10,
    avgWaitTime: "예약제"
  },
  {
    id: 7,
    name: "더 현대 서울",
    category: "쇼핑",
    rating: 4.7,
    reviewCount: 5600,
    status: "영업중",
    distance: "5.5km",
    waitTime: "혼잡",
    teamsWaiting: 0,
    image: "figma:asset/f6e99011f100876c822ffd7b61f7c4624590aec4.png",
    isFavorite: false,
    description: "도심 속 자연을 품은 미래형 백화점.",
    visitCount: 1,
    avgWaitTime: "-"
  },
  {
    id: 8,
    name: "스타벅스 리저브",
    category: "카페",
    rating: 4.6,
    reviewCount: 1500,
    status: "영업중",
    distance: "100m",
    waitTime: "5분 대기",
    teamsWaiting: 3,
    image: "https://images.unsplash.com/photo-1739723745132-97df9db49db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc3MDg3MjU3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isFavorite: true,
    description: "다양한 추출 방식의 리저브 커피를 경험하세요.",
    visitCount: 20,
    avgWaitTime: "평균 5분"
  }
];

export const businessQueue = [
  { id: 1, name: "김민준", partySize: 2, type: "예약" as const, time: "18:00", status: "waiting" as const, notes: "창가 자리 선호" },
  { id: 2, name: "이서연", partySize: 4, type: "줄서기" as const, time: "18:05", status: "waiting" as const },
  { id: 3, name: "박지훈", partySize: 2, type: "줄서기" as const, time: "18:12", status: "waiting" as const },
  { id: 4, name: "최수민", partySize: 3, type: "예약" as const, time: "18:30", status: "waiting" as const, notes: "생일 케이크 지참" },
  { id: 5, name: "정우성", partySize: 2, type: "줄서기" as const, time: "18:35", status: "waiting" as const },
  { id: 6, name: "강하늘", partySize: 5, type: "줄서기" as const, time: "18:40", status: "waiting" as const },
  { id: 7, name: "윤아름", partySize: 2, type: "예약" as const, time: "19:00", status: "waiting" as const },
  { id: 8, name: "송민호", partySize: 2, type: "줄서기" as const, time: "19:10", status: "waiting" as const },
  { id: 9, name: "임재범", partySize: 4, type: "줄서기" as const, time: "19:15", status: "seated" as const },
  { id: 10, name: "홍길동", partySize: 2, type: "줄서기" as const, time: "17:50", status: "cancelled" as const, notes: "노쇼" },
];

export const businessStats = {
  todayAverage: "18분",
  yesterdayComparison: "3분 증가",
  hourlyTraffic: [
    { hour: "11시", value: 20 },
    { hour: "12시", value: 85 },
    { hour: "13시", value: 60 },
    { hour: "14시", value: 30 },
    { hour: "15시", value: 25 },
    { hour: "16시", value: 40 },
    { hour: "17시", value: 55 },
    { hour: "18시", value: 90 },
    { hour: "19시", value: 95 },
    { hour: "20시", value: 70 },
    { hour: "21시", value: 40 },
  ]
};
