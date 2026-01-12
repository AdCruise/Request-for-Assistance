import { Filter, ChevronDown, Grid, Bell } from 'lucide-react';

export function Header({ activePage }: { activePage: string }) {
  return (
    <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-white text-2xl">{activePage}</h1>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 text-gray-300 text-sm transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 text-gray-300 text-sm transition-colors">
            <span>This month</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          
          <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition-colors">
            <Grid className="w-4 h-4" />
          </button>
          
          <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition-colors relative">
            <Bell className="w-4 h-4" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></div>
          </button>
          
          <div className="flex items-center gap-2 ml-2">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="Brandon Lee"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="text-left">
              <div className="text-white text-sm">Andre</div>
              <div className="text-gray-400 text-xs">andrewey26@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}