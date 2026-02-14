'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  BarChart2, 
  FileText, 
  Ticket, 
  MessageSquare, 
  Shield, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const sidebarItems = [
  { icon: LayoutDashboard, label: '대시보드', to: '/dashboard' },
  { icon: Users, label: '대기열 관리', to: '/queues' },
  { icon: Store, label: '매장 설정', to: '/store' },
  { icon: BarChart2, label: '인사이트', to: '/insights' },
  { icon: FileText, label: '보고서', to: '/reports/store' },
  { icon: Ticket, label: '프로모션', to: '/promotions/coupons' },
  { icon: MessageSquare, label: '고객 및 메시지', to: '/customers' },
  { icon: Shield, label: '팀 및 권한', to: '/team' },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = React.useState(false);
  const pathname = usePathname();

  return (
    <div 
      className={cn(
        "h-screen bg-[#1D3557] text-white flex flex-col transition-all duration-300 shadow-xl z-50",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo Area */}
      <div className="h-16 flex items-center px-4 border-b border-[#2A4A7F]">
        <div className="flex items-center gap-2 font-bold text-xl text-[#FFC857] truncate">
          <div className="w-8 h-8 rounded bg-[#FFC857] flex items-center justify-center shrink-0">
             <span className="text-[#1D3557]">W</span>
          </div>
          {!collapsed && <span>Waitup</span>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              href={item.to}
              className={cn(
                "flex items-center px-4 py-3 mx-2 rounded-lg transition-colors group relative cursor-pointer",
                isActive 
                  ? "bg-[#2A4A7F] text-[#FFC857]" 
                  : "text-gray-300 hover:bg-[#2A4A7F]/50 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", collapsed ? "mx-auto" : "mr-3")} />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              
              {/* Tooltip for collapsed state */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#1D3557] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Toggle */}
      <div className="p-4 border-t border-[#2A4A7F]">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded hover:bg-[#2A4A7F] text-gray-300 transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : (
            <div className="flex items-center w-full">
              <ChevronLeft size={20} />
              <span className="ml-2 text-sm">사이드바 접기</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
}