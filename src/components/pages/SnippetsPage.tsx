import { FileText, Tag, Clock, Search } from 'lucide-react';

export function SnippetsPage() {
  const snippets = [
    {
      id: 1,
      title: 'Q4 Revenue Goals Discussion',
      meeting: 'Product Strategy Q4',
      timestamp: '14:35',
      tags: ['Revenue', 'Planning', 'Goals'],
      content: 'We need to focus on increasing ARR by 30% in Q4. Key initiatives include enterprise expansion and product-led growth.',
      date: 'Nov 30, 2025'
    },
    {
      id: 2,
      title: 'Design System Component Library',
      meeting: 'Design System Review',
      timestamp: '10:22',
      tags: ['Design', 'Components', 'UI'],
      content: 'The new component library will include 50+ reusable components with full TypeScript support and accessibility features.',
      date: 'Nov 29, 2025'
    },
    {
      id: 3,
      title: 'Sprint Velocity Analysis',
      meeting: 'Sprint Planning',
      timestamp: '15:45',
      tags: ['Agile', 'Metrics', 'Planning'],
      content: 'Current sprint velocity is 42 points. We should aim for 45-50 points next sprint by reducing technical debt.',
      date: 'Nov 28, 2025'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1">Meeting Snippets</h2>
          <p className="text-gray-400">Key moments and insights from your meetings</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search snippets..."
              className="bg-transparent text-white outline-none w-64"
            />
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
            Create Snippet
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Snippets</div>
          <div className="text-white text-2xl">1,245</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">This Week</div>
          <div className="text-white text-2xl">87</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Tagged</div>
          <div className="text-white text-2xl">856</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Favorites</div>
          <div className="text-white text-2xl">142</div>
        </div>
      </div>

      {/* Snippets Grid */}
      <div className="grid grid-cols-2 gap-6">
        {snippets.map((snippet) => (
          <div key={snippet.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all group cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-white text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                {snippet.title}
              </h3>
              <Clock className="w-4 h-4 text-gray-400" />
            </div>
            
            <p className="text-gray-300 text-sm mb-4 line-clamp-2">{snippet.content}</p>
            
            <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
              <FileText className="w-4 h-4" />
              <span>{snippet.meeting}</span>
              <span>•</span>
              <span>{snippet.timestamp}</span>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              {snippet.tags.map((tag, idx) => (
                <span key={idx} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-400 text-xs">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-gray-500 text-xs">{snippet.date}</span>
              <button className="text-purple-400 text-sm hover:text-purple-300 transition-colors">View Full Context →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
