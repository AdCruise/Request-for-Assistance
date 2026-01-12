import { Calendar, Clock, Users, TrendingUp, Video } from 'lucide-react';

export function HomePage() {
  const upcomingMeetings = [
    { title: 'Product Review', time: '2:00 PM', participants: 5, platform: 'Google Meet' },
    { title: 'Design Sync', time: '3:30 PM', participants: 3, platform: 'Zoom' },
    { title: 'Sprint Planning', time: '5:00 PM', participants: 8, platform: 'MS Teams' },
  ];

  const recentActivity = [
    { action: 'Meeting recorded', meeting: 'Q4 Strategy', time: '2 hours ago' },
    { action: 'AI Tag added', meeting: 'Product Demo', time: '4 hours ago' },
    { action: 'Action item completed', meeting: 'Design Review', time: '5 hours ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <h2 className="text-3xl text-white mb-2">Welcome back, Andre! 👋</h2>
        <p className="text-gray-300">You have 3 meetings scheduled for today</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Quick Stats */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 text-purple-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">52</div>
          <div className="text-gray-400 text-sm">Meetings This Week</div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-pink-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">24h</div>
          <div className="text-gray-400 text-sm">Total Time</div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-purple-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">156</div>
          <div className="text-gray-400 text-sm">Participants</div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-4">
            <Video className="w-8 h-8 text-pink-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">95%</div>
          <div className="text-gray-400 text-sm">Attendance Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Upcoming Meetings */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-xl mb-4">Today's Meetings</h3>
          <div className="space-y-3">
            {upcomingMeetings.map((meeting, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-purple-500/50 transition-all duration-200 cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white">{meeting.title}</h4>
                  <span className="text-gray-400 text-sm">{meeting.time}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {meeting.participants}
                  </span>
                  <span>{meeting.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-xl mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b border-white/10 last:border-0">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 mt-2"></div>
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-gray-400 text-xs">{activity.meeting}</p>
                  <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}