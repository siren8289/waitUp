
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, Search, Calendar, Settings, User, BarChart2, List, Grid } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper to merge classes
export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const IndividualNav = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname.startsWith(path);

  const navItemClass = (path: string) => cn(
    "flex flex-col items-center gap-1 transition-all duration-200 hover:scale-110 active:scale-95",
    isActive(path) ? "text-black scale-105" : "text-gray-400 hover:text-gray-600"
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-[#f2f7f0] border-t border-gray-200 h-[60px] flex items-center justify-around z-50">
      <Link to="/individual/home" className={navItemClass('/individual/home')}>
        <Home size={24} fill={isActive('/individual/home') ? "currentColor" : "none"} />
      </Link>
      <Link to="/individual/map" className={navItemClass('/individual/map')}>
        <Search size={24} />
      </Link>
      <Link to="/individual/queue" className={navItemClass('/individual/queue')}>
        <Calendar size={24} />
      </Link>
      <Link to="/individual/settings" className={navItemClass('/individual/settings')}>
        <Settings size={24} />
      </Link>
      <Link to="/individual/mypage" className={navItemClass('/individual/mypage')}>
        <User size={24} fill={isActive('/individual/mypage') ? "currentColor" : "none"} />
      </Link>
    </div>
  );
};

const BusinessNav = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItemClass = (path: string) => cn(
    "flex flex-col items-center gap-1 transition-all duration-200 hover:scale-110 active:scale-95",
    isActive(path) ? "text-black scale-105" : "text-gray-400 hover:text-gray-600"
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-[#f2f7f0] border-t border-gray-200 h-[60px] flex items-center justify-around z-50">
      <Link to="/business/home" className={navItemClass('/business/home')}>
        <Grid size={24} fill={isActive('/business/home') ? "currentColor" : "none"} />
      </Link>
      <Link to="/business/queue-list" className={navItemClass('/business/queue-list')}>
        <List size={24} />
      </Link>
      <Link to="/business/settings" className={navItemClass('/business/settings')}>
        <Settings size={24} />
      </Link>
    </div>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isIndividual = location.pathname.startsWith('/individual');
  const isBusiness = location.pathname.startsWith('/business');
  const showNav = isIndividual || isBusiness;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center font-sans">
      <div className="w-full max-w-[430px] bg-[#f2f7f0] min-h-screen relative shadow-xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto pb-[70px] scrollbar-hide">
           {children}
        </div>

        {isIndividual && <IndividualNav />}
        {isBusiness && <BusinessNav />}
        {!showNav && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full" />
        )}
      </div>
    </div>
  );
};
