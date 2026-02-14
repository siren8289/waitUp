import React, { createContext, useContext, useState } from 'react';
import { queueData as initialQueueData, stores as initialStores, businessQueue as initialBusinessQueue, businessStats as initialBusinessStats, currentUser as initialUser } from '../data';

// --- Types ---

export type UserType = 'individual' | 'business';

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
  type: '예약' | '줄서기';
  time: string;
  status: 'waiting' | 'seated' | 'cancelled';
  notes?: string;
}

export interface BusinessStats {
  todayAverage: string;
  yesterdayComparison: string;
  hourlyTraffic: { hour: string; value: number }[];
}

interface AppContextType {
  // User State
  user: User;
  setUser: (user: User) => void;
  
  // Data State
  stores: Store[];
  
  // Individual Queue State
  myQueue: MyQueueStatus | null;
  joinQueue: (storeId: number, partySize: number) => void;
  cancelQueue: () => void;
  
  // Business State
  businessQueue: BusinessQueueItem[];
  businessStats: BusinessStats;
  addCustomer: (customer: Omit<BusinessQueueItem, 'id' | 'status'>) => void;
  updateCustomerStatus: (id: number, status: BusinessQueueItem['status']) => void;
  removeCustomer: (id: number) => void;
}

// --- Context ---

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  // User State
  const [user, setUser] = useState<User>({ ...initialUser, type: 'individual' });

  // Store Data (Mock Database)
  const [stores, setStores] = useState<Store[]>(initialStores);

  // Individual: Active Queue State
  const [myQueue, setMyQueue] = useState<MyQueueStatus | null>({
    active: true,
    ...initialQueueData
  });

  // Business: Queue Management State
  const [businessQueue, setBusinessQueue] = useState<BusinessQueueItem[]>(initialBusinessQueue);
  const [businessStats, setBusinessStats] = useState<BusinessStats>(initialBusinessStats);

  // --- Actions ---

  // Individual Actions
  const joinQueue = (storeId: number, partySize: number) => {
    const store = stores.find(s => s.id === storeId);
    if (!store) return;

    // Create a mock active queue
    const newQueue: MyQueueStatus = {
      active: true,
      currentWaitNumber: `A-${Math.floor(Math.random() * 100) + 50}`, // Random new number
      myPartySize: partySize,
      estimatedWaitTime: "약 20분",
      teamsAhead: store.teamsWaiting + 1,
      storeName: store.name,
      storeLocation: "서울시 강남구", // Mock location
      participants: [
        { name: user.name, status: "대기중" }
      ]
    };
    setMyQueue(newQueue);
  };

  const cancelQueue = () => {
    setMyQueue(null);
  };

  // Business Actions
  const addCustomer = (customer: Omit<BusinessQueueItem, 'id' | 'status'>) => {
    const newId = Math.max(...businessQueue.map(i => i.id), 0) + 1;
    const newItem: BusinessQueueItem = {
      ...customer,
      id: newId,
      status: 'waiting'
    };
    setBusinessQueue(prev => [...prev, newItem]);
  };

  const updateCustomerStatus = (id: number, status: BusinessQueueItem['status']) => {
    setBusinessQueue(prev => prev.map(item => 
      item.id === id ? { ...item, status } : item
    ));
  };

  const removeCustomer = (id: number) => {
    setBusinessQueue(prev => prev.filter(item => item.id !== id));
  };

  return (
    <AppContext.Provider value={{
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
      removeCustomer
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    // Return default/fallback context to prevent crashes when rendered outside AppProvider
    // This is especially useful for isolated component previews or if the router fails to wrap properly.
    return {
      user: { ...initialUser, type: 'individual' as UserType },
      setUser: () => console.warn('setUser called outside AppProvider'),
      stores: initialStores,
      myQueue: { active: true, ...initialQueueData },
      joinQueue: () => console.warn('joinQueue called outside AppProvider'),
      cancelQueue: () => console.warn('cancelQueue called outside AppProvider'),
      businessQueue: initialBusinessQueue,
      businessStats: initialBusinessStats,
      addCustomer: () => console.warn('addCustomer called outside AppProvider'),
      updateCustomerStatus: () => console.warn('updateCustomerStatus called outside AppProvider'),
      removeCustomer: () => console.warn('removeCustomer called outside AppProvider'),
    };
  }
  return context;
};
