'use client';

import React from 'react';
import { 
  Users, 
  Clock, 
  UserX, 
  Bell, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronDown
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: '10:00', uv: 40, pv: 24, amt: 2400 },
  { name: '11:00', uv: 30, pv: 13, amt: 2210 },
  { name: '12:00', uv: 20, pv: 98, amt: 2290 },
  { name: '13:00', uv: 27, pv: 39, amt: 2000 },
  { name: '14:00', uv: 18, pv: 48, amt: 2181 },
  { name: '15:00', uv: 23, pv: 38, amt: 2500 },
  { name: '16:00', uv: 34, pv: 43, amt: 2100 },
];

const StatCard = ({ title, value, change, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-[#1D3557]">{value}</h3>
      <div className={`flex items-center mt-2 text-xs font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
        <span>{change} 전일 대비</span>
      </div>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const NotificationItem = ({ title, time, type }: any) => {
  const bgColor = type === 'alert' ? 'bg-red-50 border-red-100 text-red-700' : 'bg-blue-50 border-blue-100 text-blue-700';
  return (
    <div className={`p-4 rounded-lg border mb-3 flex items-start gap-3 ${bgColor}`}>
      <Bell size={16} className="mt-0.5 shrink-0" />
      <div>
        <h4 className="font-medium text-sm">{title}</h4>
        <p className="text-xs opacity-75 mt-1">{time}</p>
      </div>
    </div>
  );
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="총 대기 팀" 
          value="12" 
          change="+2.5%" 
          trend="up"
          icon={Users} 
          color="bg-[#1D3557]" 
        />
        <StatCard 
          title="평균 대기 시간" 
          value="24분" 
          change="-4.1%" 
          trend="down" 
          icon={Clock} 
          color="bg-[#FFC857]" 
        />
        <StatCard 
          title="호출 / 대기 중" 
          value="3" 
          change="변동 없음" 
          trend="up"
          icon={Bell} 
          color="bg-green-500" 
        />
        <StatCard 
          title="노쇼 위험" 
          value="15%" 
          change="+1.2%" 
          trend="up" 
          icon={UserX} 
          color="bg-red-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-[#1D3557]">트래픽 현황</h3>
            <div className="relative">
              <select className="appearance-none bg-white border border-gray-200 text-gray-700 text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-[#1D3557] focus:border-transparent cursor-pointer">
                <option>오늘</option>
                <option>어제</option>
                <option>지난 7일</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D3557" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1D3557" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="uv" 
                  stroke="#1D3557" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorUv)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-[#1D3557]">알림 센터</h3>
            <span className="text-xs font-medium text-[#1D3557] bg-blue-50 px-2 py-1 rounded-full">3개 신규</span>
          </div>
          <div className="space-y-4">
            <NotificationItem 
              title="SMS 발송 실패 (대기번호 #42)" 
              time="10분 전" 
              type="alert" 
            />
            <NotificationItem 
              title="보증금 입금 대기 초과 (15분 이상)" 
              time="25분 전" 
              type="warning" 
            />
            <NotificationItem 
              title="혼잡 경고: A홀" 
              time="1시간 전" 
              type="warning" 
            />
          </div>
          <button className="w-full mt-4 py-2 text-sm text-[#1D3557] font-medium border border-[#1D3557] rounded-lg hover:bg-gray-50 transition-colors">
            전체 알림 보기
          </button>
        </div>
      </div>
    </div>
  );
}
