import { CheckSquare, Circle, CheckCircle2, Clock, User } from 'lucide-react';

export function ActionItemsPage() {
  const actionItems = [
    { id: 1, task: 'Review Q4 financial projections', assignee: 'Brandon Lee', dueDate: 'Dec 5, 2025', priority: 'high', status: 'pending', meeting: 'Product Strategy Q4' },
    { id: 2, task: 'Update design system documentation', assignee: 'Sarah Chen', dueDate: 'Dec 3, 2025', priority: 'medium', status: 'in-progress', meeting: 'Design System Review' },
    { id: 3, task: 'Prepare sprint retrospective slides', assignee: 'Mike Johnson', dueDate: 'Dec 1, 2025', priority: 'low', status: 'completed', meeting: 'Sprint Planning' },
    { id: 4, task: 'Send meeting notes to stakeholders', assignee: 'Brandon Lee', dueDate: 'Nov 30, 2025', priority: 'high', status: 'pending', meeting: 'Product Strategy Q4' },
    { id: 5, task: 'Schedule follow-up with engineering team', assignee: 'Emily Davis', dueDate: 'Dec 2, 2025', priority: 'medium', status: 'in-progress', meeting: 'Technical Review' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1">Action Items</h2>
          <p className="text-gray-400">Track and manage tasks from your meetings</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Create Action Item
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Items</div>
          <div className="text-white text-2xl">147</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-yellow-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Pending</div>
          <div className="text-white text-2xl">42</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-blue-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">In Progress</div>
          <div className="text-white text-2xl">58</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-green-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Completed</div>
          <div className="text-white text-2xl">47</div>
        </div>
      </div>

      {/* Action Items Table */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg text-purple-400 text-sm">
              All
            </button>
            <button className="px-4 py-2 hover:bg-white/5 rounded-lg text-gray-400 text-sm transition-all">
              Pending
            </button>
            <button className="px-4 py-2 hover:bg-white/5 rounded-lg text-gray-400 text-sm transition-all">
              In Progress
            </button>
            <button className="px-4 py-2 hover:bg-white/5 rounded-lg text-gray-400 text-sm transition-all">
              Completed
            </button>
          </div>
        </div>
        
        <div className="divide-y divide-white/10">
          {actionItems.map((item) => (
            <div key={item.id} className="p-6 hover:bg-white/5 transition-all group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="mt-1">{getStatusIcon(item.status)}</div>
                <div className="flex-1">
                  <h4 className="text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                    {item.task}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {item.assignee}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {item.dueDate}
                    </span>
                    <span className="text-gray-500">from {item.meeting}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs border ${getPriorityColor(item.priority)}`}>
                  {item.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
