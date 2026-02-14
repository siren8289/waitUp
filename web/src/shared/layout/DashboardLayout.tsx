'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Bell, User } from 'lucide-react';

const mockNotifications = [
  { id: 1, title: '대기열 혼잡 경고', message: '메인 홀 대기 인원이 10팀을 초과했습니다. 확인이 필요합니다.', time: '5분 전', read: false },
  { id: 2, title: '예약 취소 알림', message: '오후 7시 VIP 룸 예약이 취소되었습니다.', time: '1시간 전', read: true },
  { id: 3, title: '일일 리포트 생성', message: '어제 자 매출 및 방문자 리포트가 생성되었습니다.', time: '3시간 전', read: true },
  { id: 4, title: '새로운 시스템 공지', message: '다음 주 화요일 정기 점검이 예정되어 있습니다.', time: '1일 전', read: true },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-[#1D3557]">대시보드</h1>
          </div>
          <div className="flex items-center gap-4">
            
            {/* Notification Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full hover:bg-gray-100 text-gray-500 focus:outline-none transition-colors"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40 cursor-default" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                      <h3 className="font-bold text-sm text-[#1D3557]">알림</h3>
                      <button className="text-xs text-blue-600 hover:underline font-medium">모두 읽음</button>
                    </div>
                    <div className="max-h-[24rem] overflow-y-auto">
                      {mockNotifications.map((n) => (
                        <div key={n.id} className={`px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors ${!n.read ? 'bg-blue-50/40' : ''}`}>
                          <div className="flex justify-between items-start mb-1">
                            <span className={`text-sm font-medium ${!n.read ? 'text-[#1D3557]' : 'text-gray-600'}`}>
                              {n.title}
                            </span>
                            <span className="text-xs text-gray-400">{n.time}</span>
                          </div>
                          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{n.message}</p>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-2 border-t border-gray-50 bg-gray-50/50 text-center">
                      <button className="text-xs font-medium text-gray-500 hover:text-[#1D3557]">
                        지난 알림 모두 보기
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right hidden md:block">
                <div className="text-sm font-semibold text-[#1D3557]">관리자</div>
                <div className="text-xs text-gray-500">매장 매니저</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#1D3557] flex items-center justify-center text-white ring-2 ring-gray-100 cursor-pointer hover:ring-gray-200 transition-all">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-[#E9F1E5] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
