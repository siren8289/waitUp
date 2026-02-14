import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  BarChart3, 
  FileText, 
  Ticket, 
  MessageSquare, 
  ShieldCheck,
  LogOut,
  Settings
} from 'lucide-react';
import { cn } from './ui/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'queues', label: 'Queue Management', icon: Users },
    { id: 'store', label: 'Store Operations', icon: Store },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'promotions', label: 'Promotions', icon: Ticket },
    { id: 'customers', label: 'Customers', icon: MessageSquare },
    { id: 'team', label: 'Team & Permissions', icon: ShieldCheck },
  ];

  return (
    <div className="h-screen w-64 bg-[#1D3557] text-white flex flex-col shadow-xl z-20 fixed left-0 top-0">
      <div className="p-6 border-b border-[#2a4a75]">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="text-[#FFC857]">Q</span>ueueAdmin
        </h1>
        <p className="text-xs text-gray-400 mt-1">Manage your store efficiently</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group",
                    isActive 
                      ? "bg-[#FFC857] text-[#1D3557] font-semibold shadow-md" 
                      : "text-gray-300 hover:bg-[#2a4a75] hover:text-white"
                  )}
                >
                  <Icon size={20} className={cn(isActive ? "text-[#1D3557]" : "text-gray-400 group-hover:text-white")} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-[#2a4a75]">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white hover:bg-[#2a4a75] rounded-lg transition-colors">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors mt-1">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
