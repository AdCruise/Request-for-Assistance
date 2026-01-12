import { Clock } from 'lucide-react';

export function TimeSpentCard() {
  const participants = [
    { name: 'Elna Lopez', role: 'Uxion Devsigner', time: '40h 10m', percentage: 75 },
    { name: 'Elna Lopez', role: 'Uxion Devsigner', time: '40h 10m', percentage: 65 },
    { name: 'Elna Lopez', role: 'Uxion Devsigner', time: '40h 10m', percentage: 55 },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-white">Time Spent in Meetings</span>
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Participants</span>
            <span className="px-2 py-1 bg-white/10 rounded text-white">25</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Average</span>
            <span className="px-2 py-1 bg-white/10 rounded text-white">10h</span>
          </div>
          <span className="text-gray-400">Time Spent</span>
        </div>
      </div>
      
      <div className="space-y-4">
        {participants.map((participant, index) => (
          <div key={index} className="flex items-center gap-4">
            <img
              src={`https://images.unsplash.com/photo-${1494790108377 + index}?w=100&h=100&fit=crop`}
              alt={participant.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="text-white text-sm mb-1">{participant.name}</div>
              <div className="text-gray-400 text-xs mb-2">{participant.role}</div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  style={{ width: `${participant.percentage}%` }}
                />
              </div>
            </div>
            <span className="text-gray-300 text-sm">{participant.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
