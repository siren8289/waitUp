import React, { useState } from 'react';
import { 
  Users, 
  PhoneCall, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MessageSquare, 
  Search,
  Filter,
  MoreVertical,
  ChevronRight,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type QueueStatus = 'waiting' | 'called' | 'entered' | 'cancelled' | 'noshow';

interface QueueItem {
  id: string;
  name: string;
  phone: string;
  size: number;
  status: QueueStatus;
  waitTime: number; // minutes
  registeredAt: string;
  note?: string;
}

const MOCK_QUEUE: QueueItem[] = [
  { id: '1', name: 'Kim Min-su', phone: '010-****-1234', size: 2, status: 'waiting', waitTime: 15, registeredAt: '18:30', note: 'Baby chair needed' },
  { id: '2', name: 'Lee Ji-won', phone: '010-****-5678', size: 4, status: 'waiting', waitTime: 10, registeredAt: '18:35' },
  { id: '3', name: 'Park Seo-joon', phone: '010-****-9012', size: 2, status: 'called', waitTime: 25, registeredAt: '18:20' },
  { id: '4', name: 'Choi Woo-shik', phone: '010-****-3456', size: 3, status: 'entered', waitTime: 40, registeredAt: '18:05' },
  { id: '5', name: 'Jennie Kim', phone: '010-****-7890', size: 2, status: 'waiting', waitTime: 5, registeredAt: '18:40' },
  { id: '6', name: 'Lisa Manobal', phone: '010-****-1122', size: 5, status: 'cancelled', waitTime: 0, registeredAt: '18:45' },
];

export function QueueManagement() {
  const [activeTab, setActiveTab] = useState<QueueStatus>('waiting');
  const [queue, setQueue] = useState<QueueItem[]>(MOCK_QUEUE);
  const [selectedTeam, setSelectedTeam] = useState<QueueItem | null>(null);

  const filteredQueue = queue.filter(item => item.status === activeTab);

  const handleStatusChange = (id: string, newStatus: QueueStatus) => {
    setQueue(queue.map(item => item.id === id ? { ...item, status: newStatus } : item));
    setSelectedTeam(null);
  };

  return (
    <div className="flex h-screen bg-[#F3F4F6] overflow-hidden">
      {/* Main Queue List */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm z-10">
          <h1 className="text-2xl font-bold text-[#1D3557] flex items-center gap-2">
            <Users className="text-[#FFC857]" /> Queue Management
          </h1>
          <div className="flex gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search name or phone..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none w-64"
                />
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                <Filter size={18} /> Filter
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-[#1D3557] text-white rounded-lg hover:bg-[#2a4a75] text-sm font-bold shadow-md">
                + Add Walk-in
             </button>
          </div>
        </header>

        {/* Status Tabs */}
        <div className="px-6 pt-6 pb-0 bg-[#F3F4F6]">
          <div className="flex border-b border-gray-300 gap-6 overflow-x-auto">
            {['waiting', 'called', 'entered', 'cancelled', 'noshow'].map((status) => (
              <button
                key={status}
                onClick={() => setActiveTab(status as QueueStatus)}
                className={`pb-3 text-sm font-medium capitalize transition-all relative ${
                  activeTab === status 
                    ? 'text-[#1D3557] border-b-2 border-[#1D3557]' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {status} 
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === status ? 'bg-[#1D3557] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {queue.filter(i => i.status === status).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Queue Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode='popLayout'>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredQueue.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={item.id}
                  onClick={() => setSelectedTeam(item)}
                  className={`bg-white rounded-xl border border-gray-200 p-5 cursor-pointer transition-all hover:shadow-md hover:border-[#1D3557] relative overflow-hidden group ${selectedTeam?.id === item.id ? 'ring-2 ring-[#1D3557] shadow-md' : ''}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#1D3557]">{item.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <Users size={14} /> {item.size} People
                      </p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-bold text-[#FFC857]">#{item.id}</span>
                      <span className="text-xs font-mono text-gray-400">{item.registeredAt}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-4 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    <Clock size={16} className="text-gray-400" />
                    <span>Waited <span className="font-bold text-[#1D3557]">{item.waitTime} min</span></span>
                  </div>

                  {item.note && (
                    <div className="mt-3 text-xs bg-yellow-50 text-yellow-800 px-3 py-1.5 rounded-md border border-yellow-100 flex items-start gap-2">
                      <MessageSquare size={12} className="mt-0.5 shrink-0" />
                      {item.note}
                    </div>
                  )}

                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="text-gray-400" />
                  </div>
                </motion.div>
              ))}
              
              {filteredQueue.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Users size={32} className="text-gray-300" />
                  </div>
                  <p className="text-lg font-medium">No teams in {activeTab}</p>
                </div>
              )}
            </div>
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedTeam && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-96 bg-white border-l border-gray-200 shadow-xl flex flex-col z-20 h-full fixed right-0 top-0"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-[#f9fafb]">
              <div>
                <h2 className="text-2xl font-bold text-[#1D3557]">{selectedTeam.name}</h2>
                <p className="text-gray-500 text-sm mt-1">Ticket #{selectedTeam.id}</p>
              </div>
              <button onClick={() => setSelectedTeam(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <XCircle size={24} className="text-gray-400" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="text-xs text-gray-500 uppercase font-semibold">Party Size</span>
                    <p className="text-xl font-bold text-[#1D3557] mt-1">{selectedTeam.size}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="text-xs text-gray-500 uppercase font-semibold">Wait Time</span>
                    <p className="text-xl font-bold text-[#1D3557] mt-1">{selectedTeam.waitTime}m</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Phone size={16} /> Contact Info
                  </h3>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex justify-between items-center">
                    <span className="font-mono text-gray-700">{selectedTeam.phone}</span>
                    <button className="text-blue-600 text-xs font-bold hover:underline">COPY</button>
                  </div>
                </div>

                {selectedTeam.note && (
                   <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <MessageSquare size={16} /> Request Note
                    </h3>
                    <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-sm text-yellow-900">
                      {selectedTeam.note}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 space-y-3">
              {selectedTeam.status === 'waiting' && (
                <>
                  <button 
                    onClick={() => handleStatusChange(selectedTeam.id, 'called')}
                    className="w-full py-3 bg-[#1D3557] text-white rounded-xl font-bold shadow-lg hover:bg-[#2a4a75] transition-transform active:scale-95 flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={18} /> Call Customer
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="w-full py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
                      Skip
                    </button>
                    <button 
                      onClick={() => handleStatusChange(selectedTeam.id, 'cancelled')}
                      className="w-full py-2 bg-white border border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}

              {selectedTeam.status === 'called' && (
                <>
                  <button 
                    onClick={() => handleStatusChange(selectedTeam.id, 'entered')}
                    className="w-full py-3 bg-green-600 text-white rounded-xl font-bold shadow-lg hover:bg-green-700 transition-transform active:scale-95 flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} /> Mark as Entered
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedTeam.id, 'noshow')}
                    className="w-full py-2 bg-white border border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50"
                  >
                    Mark No-Show
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
