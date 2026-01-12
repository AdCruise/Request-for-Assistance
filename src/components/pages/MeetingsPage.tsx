import { Video, Calendar, Users, Clock, Search } from 'lucide-react';

export function MeetingsPage() {
  const meetings = [
    {
      id: 1,
      title: 'Product Strategy Q4',
      date: 'Nov 30, 2025',
      time: '2:00 PM - 3:30 PM',
      platform: 'Google Meet',
      participants: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e'],
      status: 'upcoming',
      duration: '90 min'
    },
    {
      id: 2,
      title: 'Design System Review',
      date: 'Nov 29, 2025',
      time: '10:00 AM - 11:00 AM',
      platform: 'Zoom',
      participants: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'],
      status: 'completed',
      duration: '60 min'
    },
    {
      id: 3,
      title: 'Sprint Planning',
      date: 'Nov 28, 2025',
      time: '3:00 PM - 4:00 PM',
      platform: 'MS Teams',
      participants: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d', 'https://images.unsplash.com/photo-1517841905240-472988babdf9', 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef'],
      status: 'completed',
      duration: '60 min'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Search */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1">All Meetings</h2>
          <p className="text-gray-400">Manage and review your meetings</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search meetings..."
              className="bg-transparent text-white outline-none w-64"
            />
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
            Schedule Meeting
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Meetings</div>
          <div className="text-white text-2xl">352</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">This Week</div>
          <div className="text-white text-2xl">52</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Upcoming</div>
          <div className="text-white text-2xl">12</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Hours</div>
          <div className="text-white text-2xl">248</div>
        </div>
      </div>

      {/* Meetings List */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-white">Recent Meetings</h3>
        </div>
        <div className="divide-y divide-white/10">
          {meetings.map((meeting) => (
            <div key={meeting.id} className="p-6 hover:bg-white/5 transition-all cursor-pointer group">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-white text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                      {meeting.title}
                    </h4>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      meeting.status === 'upcoming' 
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                        : 'bg-green-500/20 text-green-400 border border-green-500/30'
                    }`}>
                      {meeting.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {meeting.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {meeting.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      {meeting.platform}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {meeting.participants.map((avatar, idx) => (
                      <img
                        key={idx}
                        src={`${avatar}?w=100&h=100&fit=crop`}
                        alt="Participant"
                        className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover"
                      />
                    ))}
                    {meeting.participants.length > 3 && (
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 border-2 border-gray-900 flex items-center justify-center text-xs text-purple-400">
                        +2
                      </div>
                    )}
                  </div>
                  <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 text-sm transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
