export function SentimentsCard() {
  const sentiments = [
    { label: 'Positive', percentage: 34, color: 'from-pink-500 to-pink-400' },
    { label: 'Negative', percentage: 21, color: 'from-purple-500 to-purple-400' },
    { label: 'Neutral', percentage: 45, color: 'from-gray-500 to-gray-600' },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-white">😊 Sentiments</span>
      </div>
      
      <div className="flex items-center gap-6">
        {/* Donut Chart */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#374151"
              strokeWidth="12"
            />
            
            {/* Positive segment */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#positive-gradient)"
              strokeWidth="12"
              strokeDasharray={`${34 * 2.51} ${(100 - 34) * 2.51}`}
              strokeDashoffset="0"
              strokeLinecap="round"
            />
            
            {/* Negative segment */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#negative-gradient)"
              strokeWidth="12"
              strokeDasharray={`${21 * 2.51} ${(100 - 21) * 2.51}`}
              strokeDashoffset={`-${34 * 2.51}`}
              strokeLinecap="round"
            />
            
            <defs>
              <linearGradient id="positive-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
              <linearGradient id="negative-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-xl">100%</span>
          </div>
        </div>
        
        {/* Legend */}
        <div className="space-y-3">
          {sentiments.map((sentiment) => (
            <div key={sentiment.label} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${sentiment.color}`}></div>
                <span className="text-gray-300 text-sm">{sentiment.label}</span>
              </div>
              <span className="text-white text-sm">{sentiment.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
