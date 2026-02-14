export type UserType = "individual" | "business";

export interface User {
  name: string;
  email: string;
  profileImage: string | null;
  type: UserType;
}

export interface Store {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  status: string;
  distance: string;
  waitTime: string;
  teamsWaiting: number;
  image: string;
  isFavorite?: boolean;
  visitCount?: number;
  avgWaitTime?: string;
  description?: string;
}

export interface QueueParticipant {
  name: string;
  status: string;
}

export interface MyQueueStatus {
  active: boolean;
  currentWaitNumber: string;
  myPartySize: number;
  estimatedWaitTime: string;
  teamsAhead: number;
  storeName: string;
  storeLocation: string;
  participants: QueueParticipant[];
}

export interface BusinessQueueItem {
  id: number;
  name: string;
  partySize: number;
  type: "예약" | "줄서기";
  time: string;
  status: "waiting" | "seated" | "cancelled";
  notes?: string;
}

export interface BusinessStats {
  todayAverage: string;
  yesterdayComparison: string;
  hourlyTraffic: { hour: string; value: number }[];
}
