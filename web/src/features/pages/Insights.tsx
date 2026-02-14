'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: '10:00', visitors: 40, capacity: 100 },
  { name: '11:00', visitors: 60, capacity: 100 },
  { name: '12:00', visitors: 90, capacity: 100 },
  { name: '13:00', visitors: 80, capacity: 100 },
  { name: '14:00', visitors: 50, capacity: 100 },
  { name: '15:00', visitors: 65, capacity: 100 },
  { name: '16:00', visitors: 70, capacity: 100 },
];

const pieData = [
  { name: '10분 이내', value: 400 },
  { name: '10-20분', value: 300 },
  { name: '20-30분', value: 300 },
  { name: '30분 이상', value: 200 },
];

const COLORS = ['#1D3557', '#FFC857', '#E9F1E5', '#A8DADC'];

export default function Insights() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#1D3557]">혼잡도 분석</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-[#1D3557] mb-4">시간대별 트래픽</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip cursor={{fill: '#F3F4F6'}} />
                <Legend />
                <Bar dataKey="visitors" fill="#1D3557" radius={[4, 4, 0, 0]} name="방문자 수" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-[#1D3557] mb-4">대기 시간 분포</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
