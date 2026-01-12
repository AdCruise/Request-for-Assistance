import { Activity } from 'lucide-react';

export function TalkListenCard() {
  const participants = [
    { name: 'Elna Lopez', role: 'Uxion Devsigner', talk: 80, listen: 20 },
    { name: 'Elna Lopez', role: 'Uxion Devsigner', talk: 60, listen: 10 },
    { name: 'Elna Lopez', role: 'Uxion Devsigner', talk: 50, listen: 10 },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-gray-400" />
          <span className="text-white">Talk To Listen Ratio</span>
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Participants</span>
            <span className="px-2 py-1 bg-white/10 rounded text-white">25</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Talk</span>
            <span className="px-2 py-1 bg-white/10 rounded text-white">%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Listen</span>
            <span className="px-2 py-1 bg-white/10 rounded text-white">%</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {participants.map((participant, index) => (
          <div key={index} className="flex items-center gap-4">
            <img
              src={`https://images.unsplash.com/photo-${1438761681033 + index}?w=100&h=100&fit=crop`}
              alt={participant.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="text-white text-sm mb-1">{participant.name}</div>
              <div className="text-gray-400 text-xs mb-2">{participant.role}</div>
              <div className="flex gap-2 items-center">
                <span className="text-gray-400 text-xs w-8">50%</span>
                <div className="flex-1 flex gap-2">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      style={{ width: `${participant.talk}%` }}
                    />
                  </div>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden flex justify-end">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                      style={{ width: `${participant.listen}%` }}
                    />
                  </div>
                </div>
                <span className="text-gray-400 text-xs w-8 text-right">20%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
