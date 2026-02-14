'use client';

import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Calendar, Download, Filter } from 'lucide-react';
import { toast } from 'sonner';

const weeklyData = [
  { name: '월', visits: 120, waitTime: 15 },
  { name: '화', visits: 132, waitTime: 18 },
  { name: '수', visits: 101, waitTime: 12 },
  { name: '목', visits: 154, waitTime: 20 },
  { name: '금', visits: 190, waitTime: 35 },
  { name: '토', visits: 230, waitTime: 45 },
  { name: '일', visits: 210, waitTime: 40 },
];

const satisfactionData = [
  { name: '매우 만족', value: 400 },
  { name: '만족', value: 300 },
  { name: '보통', value: 100 },
  { name: '불만족', value: 20 },
];

const COLORS = ['#1D3557', '#457B9D', '#A8DADC', '#E63946'];

const ReportCard = ({ title, children, className = '' }: { title: string, children: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 ${className}`}>
    <h3 className="font-bold text-lg text-[#1D3557] mb-6">{title}</h3>
    {children}
  </div>
);

export default function Reports() {
  const [dateRange, setDateRange] = useState('이번 주');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">보고서 및 분석</h1>
          <p className="text-gray-500">매장 운영 데이터를 분석하고 인사이트를 얻으세요</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => toast.info('날짜 선택 기능은 준비 중입니다')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 text-[#1D3557]"
          >
            <Calendar size={16} />
            {dateRange}
          </button>
          <button 
            onClick={() => toast.info('보고서 내보내기 기능은 준비 중입니다')}
            className="flex items-center gap-2 px-4 py-2 bg-[#1D3557] text-white rounded-lg text-sm font-medium hover:bg-[#2A4A7F]"
          >
            <Download size={16} />
            내보내기
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportCard title="요일별 방문객 및 대기시간">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  cursor={{fill: '#F3F4F6'}}
                />
                <Bar yAxisId="left" dataKey="visits" name="방문객 수" fill="#1D3557" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="waitTime" name="평균 대기(분)" fill="#FFC857" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ReportCard>

        <ReportCard title="고객 만족도 분석">
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={satisfactionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {satisfactionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 ml-4">
              {satisfactionData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-sm text-gray-600">{entry.name}</span>
                  <span className="text-sm font-bold text-[#1D3557]">{Math.round((entry.value / 820) * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </ReportCard>
      </div>

      <ReportCard title="시간대별 혼잡도 히트맵">
        <div className="grid grid-cols-8 gap-1 text-sm">
          <div className="col-span-1"></div>
          {['월', '화', '수', '목', '금', '토', '일'].map(day => (
            <div key={day} className="text-center font-medium text-gray-500 pb-2">{day}</div>
          ))}
          
          {['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map(time => (
            <React.Fragment key={time}>
              <div className="text-right pr-2 text-gray-400 text-xs self-center">{time}</div>
              {Array(7).fill(0).map((_, i) => {
                // Random intensity for demo
                const intensity = Math.floor(Math.random() * 4);
                const bgColors = ['bg-gray-50', 'bg-blue-100', 'bg-blue-300', 'bg-[#1D3557]'];
                return (
                  <div key={i} className={`h-8 rounded ${bgColors[intensity]} hover:ring-2 ring-offset-1 ring-[#FFC857] transition-all cursor-pointer`} title="혼잡도"></div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-end items-center gap-4 mt-4 text-xs text-gray-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-50 rounded"></div>여유</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-100 rounded"></div>보통</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-300 rounded"></div>혼잡</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#1D3557] rounded"></div>매우 혼잡</div>
        </div>
      </ReportCard>
    </div>
  );
}