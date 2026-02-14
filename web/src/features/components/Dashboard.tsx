import React from 'react';
import { 
  Users, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  Bell,
  ArrowRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { time: '10:00', wait: 5 },
  { time: '11:00', wait: 12 },
  { time: '12:00', wait: 25 },
  { time: '13:00', wait: 18 },
  { time: '14:00', wait: 10 },
  { time: '15:00', wait: 8 },
  { time: '16:00', wait: 15 },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 bg-[#f5f7fa] min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1D3557]">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, Manager. Here's what's happening today.</p>
        </div>
        <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">Store Status:</span>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold uppercase tracking-wide">Open</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Waiting Teams" 
          value="12" 
          trend="+3 from last hour" 
          icon={Users} 
          color="bg-blue-50 text-blue-600"
        />
        <StatCard 
          title="Avg Wait Time" 
          value="24 min" 
          trend="-2 min from yesterday" 
          icon={Clock} 
          color="bg-amber-50 text-amber-600" 
        />
        <StatCard 
          title="Called / Pending" 
          value="3" 
          trend="Action required" 
          icon={Bell} 
          color="bg-purple-50 text-purple-600" 
        />
        <StatCard 
          title="No-Show Risk" 
          value="2" 
          trend="High probability" 
          icon={AlertTriangle} 
          color="bg-red-50 text-red-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-[#1D3557] flex items-center gap-2">
              <Activity className="text-[#FFC857]" size={20} />
              Wait Time Trend
            </h3>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-1 focus:ring-blue-500 focus:border-blue-500 block">
              <option>Today</option>
              <option>Yesterday</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1D3557', fontWeight: 600 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="wait" 
                  stroke="#1D3557" 
                  strokeWidth={3} 
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                  activeDot={{ r: 6, fill: '#FFC857', stroke: '#1D3557' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Notifications / Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#1D3557]">Alerts</h3>
            <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">3 New</span>
          </div>
          
          <div className="space-y-4">
            <AlertItem 
              type="error"
              title="SMS Delivery Failed"
              desc="Failed to send notification to 010-****-1234."
              time="10 min ago"
            />
            <AlertItem 
              type="warning"
              title="Deposit Unpaid"
              desc="Table 4 deposit confirmation pending."
              time="25 min ago"
            />
             <AlertItem 
              type="info"
              title="System Maintenance"
              desc="Scheduled for 02:00 AM tonight."
              time="2 hours ago"
            />
          </div>
          
          <button className="w-full mt-6 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors flex justify-center items-center gap-1">
            View All Notifications <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon: Icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-3xl font-bold text-[#1D3557] mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} />
        </div>
      </div>
      <div className="mt-4 flex items-center text-xs">
        <span className={trend.includes('+') || trend.includes('High') ? "text-red-500 font-medium" : "text-green-500 font-medium"}>
          {trend}
        </span>
      </div>
    </div>
  );
}

function AlertItem({ type, title, desc, time }: any) {
  const colors = {
    error: "bg-red-50 border-l-4 border-red-500",
    warning: "bg-amber-50 border-l-4 border-amber-500",
    info: "bg-blue-50 border-l-4 border-blue-500"
  };
  
  return (
    <div className={`p-3 rounded-r-lg ${colors[type as keyof typeof colors]}`}>
      <div className="flex justify-between">
        <h4 className="text-sm font-bold text-gray-800">{title}</h4>
        <span className="text-xs text-gray-500">{time}</span>
      </div>
      <p className="text-xs text-gray-600 mt-1">{desc}</p>
    </div>
  );
}
