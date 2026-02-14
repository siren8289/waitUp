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
import { TrendingUp, Users, Clock, AlertCircle } from 'lucide-react';

const HOURLY_DATA = [
  { time: '10:00', visitors: 12 },
  { time: '11:00', visitors: 25 },
  { time: '12:00', visitors: 45 },
  { time: '13:00', visitors: 38 },
  { time: '14:00', visitors: 20 },
  { time: '15:00', visitors: 18 },
  { time: '16:00', visitors: 28 },
  { time: '17:00', visitors: 35 },
  { time: '18:00', visitors: 50 },
  { time: '19:00', visitors: 60 },
  { time: '20:00', visitors: 40 },
  { time: '21:00', visitors: 22 },
];

const DEMO_DATA = [
  { name: 'Family', value: 400 },
  { name: 'Couple', value: 300 },
  { name: 'Solo', value: 100 },
  { name: 'Group', value: 200 },
];

const COLORS = ['#1D3557', '#FFC857', '#457b9d', '#e63946'];

export function Insights() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
       <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#1D3557] flex items-center gap-2">
              <TrendingUp className="text-[#FFC857]" /> Insights & Analytics
            </h1>
            <p className="text-gray-500 mt-2">Analyze your store traffic and customer patterns.</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50">Last 7 Days</button>
            <button className="px-4 py-2 bg-[#1D3557] text-white rounded-lg text-sm font-bold shadow-md">Last 30 Days</button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Traffic Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-[#1D3557] mb-6 flex items-center gap-2">
              <Clock size={20} /> Hourly Traffic Pattern
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={HOURLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f3f4f6'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="visitors" fill="#1D3557" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Demographics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-[#1D3557] mb-6 flex items-center gap-2">
              <Users size={20} /> Customer Demographics
            </h3>
            <div className="h-80 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEMO_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {DEMO_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <MetricCard 
              label="Peak Wait Time" 
              value="45 min" 
              desc="Friday 19:00 - 20:00"
              status="bad"
            />
            <MetricCard 
              label="Avg Turnover Rate" 
              value="52 min" 
              desc="Per table"
              status="good"
            />
            <MetricCard 
              label="No-Show Rate" 
              value="4.2%" 
              desc="Down 1.5% from last month"
              status="good"
            />
        </div>
    </div>
  );
}

function MetricCard({ label, value, desc, status }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h4 className="text-sm font-medium text-gray-500 mb-1">{label}</h4>
      <div className="flex items-end gap-3 mb-2">
        <span className="text-3xl font-bold text-[#1D3557]">{value}</span>
        {status === 'good' ? (
           <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full mb-1">Good</span>
        ) : (
           <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full mb-1">Attention</span>
        )}
      </div>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}
