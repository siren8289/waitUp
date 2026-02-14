import React, { createContext, useContext, useState } from "react";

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
  visitCount?: number;
  avgWaitTime?: string;
}

export interface MyQueueStatus {
  active: boolean;
  currentWaitNumber: string;
  myPartySize: number;
  estimatedWaitTime: string;
  teamsAhead: number;
  storeName: string;
  storeLocation: string;
  participants: { name: string; status: string }[];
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

const defaultUser: User = { name: "", email: "", profileImage: null, type: "individual" };
const defaultStats: BusinessStats = { todayAverage: "—", yesterdayComparison: "—", hourlyTraffic: [] };

const initialStores: Store[] = [
  { id: 1, name: "런던 베이글 뮤지엄", category: "음식점", rating: 4.8, reviewCount: 1240, status: "영업중", distance: "150m", waitTime: "45분 대기", teamsWaiting: 24, image: "" },
  { id: 2, name: "블루보틀 역삼", category: "카페", rating: 4.6, reviewCount: 890, status: "영업중", distance: "320m", waitTime: "15분 대기", teamsWaiting: 8, image: "" },
  { id: 3, name: "다운타우너 버거", category: "음식점", rating: 4.7, reviewCount: 2100, status: "영업중", distance: "500m", waitTime: "30분 대기", teamsWaiting: 15, image: "" },
  { id: 4, name: "스시 오마카세 젠", category: "음식점", rating: 4.9, reviewCount: 150, status: "영업중", distance: "800m", waitTime: "예약 마감", teamsWaiting: 0, image: "" },
  { id: 5, name: "서울 아산 내과", category: "병원", rating: 4.5, reviewCount: 56, status: "진료중", distance: "1.2km", waitTime: "20분 대기", teamsWaiting: 7, image: "" },
  { id: 6, name: "차홍룸 강남점", category: "미용실", rating: 4.8, reviewCount: 430, status: "영업중", distance: "600m", waitTime: "예약 가능", teamsWaiting: 0, image: "" },
  { id: 7, name: "더 현대 서울", category: "쇼핑", rating: 4.7, reviewCount: 5600, status: "영업중", distance: "5.5km", waitTime: "혼잡", teamsWaiting: 0, image: "" },
  { id: 8, name: "스타벅스 리저브", category: "카페", rating: 4.6, reviewCount: 1500, status: "영업중", distance: "100m", waitTime: "5분 대기", teamsWaiting: 3, image: "" },
];

type AppContextType = {
  user: User;
  setUser: (u: User) => void;
  stores: Store[];
  myQueue: MyQueueStatus | null;
  joinQueue: (storeId: number, partySize: number) => void;
  cancelQueue: () => void;
  businessQueue: BusinessQueueItem[];
  businessStats: BusinessStats;
  addCustomer: (c: Omit<BusinessQueueItem, "id" | "status">) => void;
  updateCustomerStatus: (id: number, status: BusinessQueueItem["status"]) => void;
  removeCustomer: (id: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [user, setUser] = useState<User>(defaultUser);
  const [stores, setStores] = useState<Store[]>(initialStores);
  const [myQueue, setMyQueue] = useState<MyQueueStatus | null>(null);
  const [businessQueue, setBusinessQueue] = useState<BusinessQueueItem[]>([]);
  const [businessStats, setBusinessStats] = useState<BusinessStats>(defaultStats);

  const joinQueue = (storeId: number, partySize: number) => {
    const store = stores.find((s) => s.id === storeId);
    setMyQueue({
      active: true,
      currentWaitNumber: `A-${Math.floor(Math.random() * 50) + 1}`,
      myPartySize: partySize,
      estimatedWaitTime: "약 20분",
      teamsAhead: store ? store.teamsWaiting + 1 : 5,
      storeName: store?.name ?? "매장",
      storeLocation: "서울시 강남구",
      participants: [{ name: user.name, status: "대기중" }],
    });
  };
  const cancelQueue = () => setMyQueue(null);
  const addCustomer = (c: Omit<BusinessQueueItem, "id" | "status">) => {
    const id = Math.max(0, ...businessQueue.map((i) => i.id)) + 1;
    setBusinessQueue((prev) => [...prev, { ...c, id, status: "waiting" }]);
  };
  const updateCustomerStatus = (id: number, status: BusinessQueueItem["status"]) => {
    setBusinessQueue((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  };
  const removeCustomer = (id: number) => setBusinessQueue((prev) => prev.filter((i) => i.id !== id));

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        stores,
        myQueue,
        joinQueue,
        cancelQueue,
        businessQueue,
        businessStats,
        addCustomer,
        updateCustomerStatus,
        removeCustomer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    return {
      user: defaultUser,
      setUser: () => {},
      stores: [] as Store[],
      myQueue: null,
      joinQueue: () => {},
      cancelQueue: () => {},
      businessQueue: [] as BusinessQueueItem[],
      businessStats: defaultStats,
      addCustomer: () => {},
      updateCustomerStatus: () => {},
      removeCustomer: () => {},
    };
  }
  return ctx;
}
