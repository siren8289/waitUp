'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Bell, 
  XCircle, 
  CheckCircle, 
  Clock, 
  Phone, 
  Users, 
  MessageSquare,
  MoreVertical,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type CustomerStatus = 'waiting' | 'called' | 'seated' | 'cancelled' | 'noshow';

interface Customer {
  id: string;
  number: number;
  name: string;
  people: number;
  phone: string;
  waitTime: string;
  status: CustomerStatus;
  note?: string;
  registeredAt: string;
}

const mockCustomers: Customer[] = [
  { id: '1', number: 42, name: '김민수', people: 2, phone: '010-****-1234', waitTime: '15분', status: 'waiting', registeredAt: '18:30' },
  { id: '2', number: 43, name: '이지원', people: 4, phone: '010-****-5678', waitTime: '12분', status: 'waiting', registeredAt: '18:33', note: '유아 의자 필요' },
  { id: '3', number: 44, name: '박서준', people: 2, phone: '010-****-9012', waitTime: '08분', status: 'waiting', registeredAt: '18:37' },
  { id: '4', number: 45, name: '최유진', people: 3, phone: '010-****-3456', waitTime: '05분', status: 'called', registeredAt: '18:40' },
  { id: '5', number: 46, name: '강호동', people: 6, phone: '010-****-7890', waitTime: '02분', status: 'called', registeredAt: '18:43' },
];

export default function QueueDetail() {
  const params = useParams();
  const router = useRouter();
  const queueId = params.queueId as string | undefined;
  const [activeTab, setActiveTab] = useState<CustomerStatus>('waiting');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  const filteredCustomers = mockCustomers.filter(c => c.status === activeTab);

  const tabs = [
    { id: 'waiting', label: '대기 중', count: mockCustomers.filter(c => c.status === 'waiting').length },
    { id: 'called', label: '호출됨', count: mockCustomers.filter(c => c.status === 'called').length },
    { id: 'seated', label: '착석 완료', count: 0 },
    { id: 'cancelled', label: '취소', count: 0 },
  ];

  return (
    <div className="flex h-[calc(100vh-6rem)] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Main List Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push('/queues')}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="font-bold text-[#1D3557] flex items-center gap-2">
                메인 홀 (식사)
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">ID: {queueId}</span>
              </h2>
              <p className="text-xs text-gray-500">운영 시간: 10:00 - 22:00</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <button className="p-2 text-gray-400 hover:text-[#1D3557]">
               <RefreshCw size={18} />
             </button>
             <button className="bg-[#1D3557] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2A4A7F]">
               + 현장 등록
             </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as CustomerStatus)}
              className={`flex-1 min-w-[100px] py-3 text-sm font-medium text-center border-b-2 transition-colors ${
                activeTab === tab.id 
                  ? 'border-[#1D3557] text-[#1D3557]' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="이름 또는 번호 검색..." 
              className="w-full pl-9 pr-4 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1D3557]"
            />
          </div>
          <button className="p-1.5 bg-white border border-gray-300 rounded-md text-gray-500 hover:bg-gray-50">
            <Filter size={16} />
          </button>
        </div>

        {/* Customer List */}
        <div className="flex-1 overflow-y-auto bg-gray-50/50 p-4 space-y-3">
          <AnimatePresence>
            {filteredCustomers.map((customer) => (
              <motion.div
                key={customer.id}
                layoutId={customer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedCustomer(customer)}
                className={`bg-white p-4 rounded-xl border shadow-sm cursor-pointer transition-all hover:shadow-md ${
                  selectedCustomer?.id === customer.id ? 'ring-2 ring-[#1D3557] border-[#1D3557]' : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#E9F1E5] text-[#1D3557] flex items-center justify-center font-bold text-lg">
                      {customer.number}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{customer.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><Users size={14} /> {customer.people}명</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {customer.waitTime}</span>
                      </div>
                    </div>
                  </div>
                  
                  {activeTab === 'waiting' && (
                    <button className="bg-[#1D3557] text-white p-2 rounded-lg hover:bg-[#2A4A7F] transition-colors" title="호출">
                      <Bell size={18} />
                    </button>
                  )}
                   {activeTab === 'called' && (
                    <button className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors" title="입장 확인">
                      <CheckCircle size={18} />
                    </button>
                  )}
                </div>
                {customer.note && (
                  <div className="mt-3 text-xs bg-yellow-50 text-yellow-800 px-2 py-1 rounded w-fit flex items-center gap-1">
                    <MessageSquare size={12} /> {customer.note}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredCustomers.length === 0 && (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <Users size={48} className="mb-2 opacity-20" />
              <p>이 상태의 고객이 없습니다</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Panel */}
      {selectedCustomer && (
        <div className="w-80 border-l border-gray-200 bg-white flex flex-col animate-in slide-in-from-right duration-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-[#1D3557]">고객 상세 정보</h3>
            <button onClick={() => setSelectedCustomer(null)} className="text-gray-400 hover:text-gray-600">
              <XCircle size={20} />
            </button>
          </div>
          
          <div className="p-6 flex flex-col items-center border-b border-gray-100">
            <div className="w-20 h-20 rounded-full bg-[#1D3557] text-white flex items-center justify-center text-3xl font-bold mb-3">
              {selectedCustomer.number}
            </div>
            <h2 className="text-xl font-bold">{selectedCustomer.name}</h2>
            <p className="text-gray-500">{selectedCustomer.phone}</p>
          </div>

          <div className="p-4 space-y-4 flex-1 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">인원</p>
                <p className="font-semibold flex items-center gap-1"><Users size={16} /> {selectedCustomer.people}명</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">대기 시간</p>
                <p className="font-semibold flex items-center gap-1"><Clock size={16} /> {selectedCustomer.waitTime}</p>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
               <p className="text-xs text-gray-500 mb-1">등록 시간</p>
               <p className="font-medium">{selectedCustomer.registeredAt}</p>
            </div>

            {selectedCustomer.note && (
              <div className="bg-yellow-50 border border-yellow-100 p-3 rounded-lg">
                 <p className="text-xs text-yellow-700 font-semibold mb-1">요청 사항</p>
                 <p className="text-sm text-yellow-800">{selectedCustomer.note}</p>
              </div>
            )}

            <div className="pt-4 border-t border-gray-100">
              <h4 className="font-semibold mb-3">대기 기록</h4>
              <ol className="relative border-l border-gray-200 ml-2">
                <li className="mb-4 ml-4">
                   <div className="absolute w-2 h-2 bg-gray-200 rounded-full -left-1 border border-white"></div>
                   <time className="mb-1 text-xs font-normal text-gray-400">{selectedCustomer.registeredAt}</time>
                   <p className="text-sm text-gray-500">대기열 등록</p>
                </li>
                {selectedCustomer.status === 'called' && (
                  <li className="mb-4 ml-4">
                     <div className="absolute w-2 h-2 bg-[#1D3557] rounded-full -left-1 border border-white"></div>
                     <time className="mb-1 text-xs font-normal text-gray-400">방금 전</time>
                     <p className="text-sm font-medium text-[#1D3557]">매니저 호출</p>
                  </li>
                )}
              </ol>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 space-y-2">
            {selectedCustomer.status === 'waiting' && (
              <button className="w-full py-2.5 bg-[#1D3557] text-white rounded-lg font-medium hover:bg-[#2A4A7F] flex items-center justify-center gap-2">
                <Bell size={18} /> 고객 호출
              </button>
            )}
            {selectedCustomer.status === 'called' && (
              <button className="w-full py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2">
                <CheckCircle size={18} /> 착석 완료 처리
              </button>
            )}
            <div className="grid grid-cols-2 gap-2">
               <button className="py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700">
                 노쇼 처리
               </button>
               <button className="py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50">
                 취소
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
