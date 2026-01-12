export function PlatformsCard() {
  const platforms = [
    { name: 'Google Meet', percentage: 80, color: 'from-purple-500 to-pink-500' },
    { name: 'Zoom', percentage: 60, color: 'from-purple-500 to-pink-500' },
    { name: 'MS Teams', percentage: 50, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-white">😊 Platforms</span>
      </div>
      
      <div className="space-y-4">
        {platforms.map((platform) => (
          <div key={platform.name}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span className="text-gray-300 text-sm">{platform.name}</span>
              </div>
              <span className="text-white text-sm">{platform.percentage}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="flex h-full gap-0.5">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${
                      i < (platform.percentage / 100) * 15
                        ? `bg-gradient-to-r ${platform.color}`
                        : 'bg-gray-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
