import { Users, Mail, Calendar, TrendingUp } from 'lucide-react';

export function MembersPage() {
  const members = [
    {
      name: 'Brandon Lee',
      role: 'Product Manager',
      email: 'brandon@email.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      meetings: 52,
      hours: 24,
      trend: 12
    },
    {
      name: 'Sarah Chen',
      role: 'UX Designer',
      email: 'sarah@email.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      meetings: 38,
      hours: 18,
      trend: 8
    },
    {
      name: 'Mike Johnson',
      role: 'Engineering Lead',
      email: 'mike@email.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
      meetings: 45,
      hours: 22,
      trend: -3
    },
    {
      name: 'Emily Davis',
      role: 'Marketing Manager',
      email: 'emily@email.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      meetings: 29,
      hours: 14,
      trend: 15
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1">Team Members</h2>
          <p className="text-gray-400">Manage your workspace members and their activities</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Invite Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Members</div>
          <div className="text-white text-2xl">25</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Active This Week</div>
          <div className="text-white text-2xl">22</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Avg Meetings</div>
          <div className="text-white text-2xl">14</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Avg Hours</div>
          <div className="text-white text-2xl">10h</div>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-2 gap-6">
        {members.map((member) => (
          <div key={member.email} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all group">
            <div className="flex items-start gap-4 mb-4">
              <img
                src={`${member.avatar}?w=100&h=100&fit=crop`}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/30"
              />
              <div className="flex-1">
                <h3 className="text-white text-lg mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 text-xs flex items-center gap-1">
                  <Mail className="w-3 h-3" />
                  {member.email}
                </p>
              </div>
              <div className={`flex items-center gap-1 text-xs ${member.trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                <TrendingUp className={`w-3 h-3 ${member.trend < 0 ? 'rotate-180' : ''}`} />
                {Math.abs(member.trend)}%
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                  <Calendar className="w-3 h-3" />
                  Meetings
                </div>
                <div className="text-white text-xl">{member.meetings}</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                  <Users className="w-3 h-3" />
                  Hours
                </div>
                <div className="text-white text-xl">{member.hours}h</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
