import { Tag, TrendingUp, Sparkles } from 'lucide-react';

export function AITagsPage() {
  const tags = [
    { name: 'Product Strategy', count: 145, trend: 12, color: 'purple' },
    { name: 'Revenue', count: 98, trend: 8, color: 'pink' },
    { name: 'Design', count: 87, trend: -3, color: 'blue' },
    { name: 'Engineering', count: 156, trend: 15, color: 'green' },
    { name: 'Marketing', count: 72, trend: 5, color: 'yellow' },
    { name: 'Customer Feedback', count: 64, trend: 22, color: 'red' },
  ];

  const recentlyTagged = [
    { title: 'Q4 Revenue Goals Discussion', tags: ['Revenue', 'Planning', 'Goals'], time: '2 hours ago' },
    { title: 'Design System Component Library', tags: ['Design', 'Components', 'UI'], time: '5 hours ago' },
    { title: 'Sprint Velocity Analysis', tags: ['Agile', 'Metrics', 'Planning'], time: '1 day ago' },
  ];

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      purple: 'from-purple-500 to-purple-600',
      pink: 'from-pink-500 to-pink-600',
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      yellow: 'from-yellow-500 to-yellow-600',
      red: 'from-red-500 to-red-600',
    };
    return colors[color] || colors.purple;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            AI-Generated Tags
          </h2>
          <p className="text-gray-400">Automatically categorized meeting topics and discussions</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Manage Tags
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Tags</div>
          <div className="text-white text-2xl">328</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Active Tags</div>
          <div className="text-white text-2xl">156</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">This Week</div>
          <div className="text-white text-2xl">42</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">AI Accuracy</div>
          <div className="text-white text-2xl">94%</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Popular Tags */}
        <div className="col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-xl mb-6">Popular Tags</h3>
          <div className="grid grid-cols-2 gap-4">
            {tags.map((tag) => (
              <div key={tag.name} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all group cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getColorClass(tag.color)} flex items-center justify-center`}>
                    <Tag className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${tag.trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    <TrendingUp className={`w-3 h-3 ${tag.trend < 0 ? 'rotate-180' : ''}`} />
                    {Math.abs(tag.trend)}%
                  </div>
                </div>
                <h4 className="text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                  {tag.name}
                </h4>
                <p className="text-gray-400 text-sm">{tag.count} mentions</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Tagged */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-xl mb-6">Recently Tagged</h3>
          <div className="space-y-4">
            {recentlyTagged.map((item, idx) => (
              <div key={idx} className="pb-4 border-b border-white/10 last:border-0">
                <h4 className="text-white text-sm mb-2">{item.title}</h4>
                <div className="flex flex-wrap gap-1 mb-2">
                  {item.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-400 text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-500 text-xs">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
