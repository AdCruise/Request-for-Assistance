import { Home, Calendar, FileText, CheckSquare, Tag, BarChart3, Users, Puzzle, Settings } from 'lucide-react';

export function Sidebar({ activePage, onNavigate }: { activePage: string; onNavigate: (page: string) => void }) {
  const menuItems = [
    { icon: Home, label: 'Home' },
    { icon: Calendar, label: 'Meetings' },
    { icon: FileText, label: 'Snippets' },
    { icon: CheckSquare, label: 'Action Items' },
    { icon: Tag, label: 'AI Tags' },
    { icon: BarChart3, label: 'Analytics' },
  ];

  const workstationItems = [
    { icon: Users, label: 'Members' },
    { icon: Puzzle, label: 'Integrations' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded"></div>
        </div>
        <span className="text-white">Meet <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">AI</span></span>
      </div>

      {/* Search */}
      <div className="px-4 mb-6">
        <div className="bg-white/5 rounded-lg px-3 py-2 flex items-center gap-2 border border-white/10">
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Find any discussion point..."
            className="bg-transparent text-gray-400 text-sm outline-none flex-1"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <div className="space-y-1 mb-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.label === activePage;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-black shadow-lg shadow-purple-500/50'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workstation Section */}
        <div>
          <div className="text-gray-500 text-xs uppercase px-3 mb-3">Workstation</div>
          <div className="space-y-1">
            {workstationItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.label === activePage;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-black shadow-lg shadow-purple-500/50'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}