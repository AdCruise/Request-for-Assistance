import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useState } from 'react';

const chartData = [
  { name: '10/5', value: 15, date: 'Oct 5' },
  { name: '10/6', value: 25, date: 'Oct 6' },
  { name: '10/7', value: 20, date: 'Oct 7' },
  { name: '10/8', value: 30, date: 'Oct 8' },
  { name: '10/9', value: 90, date: 'Oct 9' },
  { name: '10/10', value: 45, date: 'Oct 10' },
  { name: '10/11', value: 50, date: 'Oct 11' },
  { name: '10/12', value: 40, date: 'Oct 12' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 backdrop-blur-xl border border-purple-500/50 rounded-lg px-4 py-3 shadow-xl">
        <p className="text-purple-400 text-xs mb-1">{payload[0].payload.date}</p>
        <p className="text-white">
          <span className="text-2xl">{payload[0].value}</span>
          <span className="text-gray-400 text-sm ml-1">meetings</span>
        </p>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3 text-green-400" />
          <span className="text-green-400 text-xs">+12% from avg</span>
        </div>
      </div>
    );
  }
  return null;
};

export function GeneralStats() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full hover:border-purple-500/30 transition-all duration-300">
      <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-lg mb-6 border border-purple-500/30">
        <span className="text-white text-sm">📊 General Stats</span>
      </div>
      
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="group">
          <div className="text-gray-400 text-sm mb-2">Total Meetings</div>
          <div className="flex items-end gap-2">
            <span className="text-white text-4xl group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">352</span>
            <span className="text-green-400 text-sm mb-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12 %
            </span>
          </div>
        </div>
        
        <div className="group">
          <div className="text-gray-400 text-sm mb-2">Avg. Per Member</div>
          <div className="flex items-end gap-2">
            <span className="text-white text-4xl group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">14</span>
            <span className="text-green-400 text-sm mb-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +8 %
            </span>
          </div>
        </div>
      </div>
      
      <div className="h-48 cursor-crosshair">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData}
            onMouseMove={(state) => {
              if (state.isTooltipActive) {
                setHoveredBar(state.activeTooltipIndex ?? null);
              } else {
                setHoveredBar(null);
              }
            }}
            onMouseLeave={() => setHoveredBar(null)}
          >
            <XAxis 
              dataKey="name" 
              stroke="#666"
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke="#666"
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              ticks={[10, 20, 30, 40, 50, 60, 70, 80, 90]}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }} />
            <Bar 
              dataKey="value" 
              radius={[4, 4, 0, 0]}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={hoveredBar === index || index === 4 ? 'url(#gradient)' : '#3a3050'}
                  className="transition-all duration-200"
                />
              ))}
            </Bar>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}