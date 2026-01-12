import { Puzzle, Check, Plus } from 'lucide-react';

export function IntegrationsPage() {
  const connectedIntegrations = [
    { name: 'Google Meet', description: 'Video conferencing platform', status: 'connected', meetings: 145, logo: '🎥' },
    { name: 'Zoom', description: 'Video meetings and webinars', status: 'connected', meetings: 98, logo: '📹' },
    { name: 'Slack', description: 'Team communication', status: 'connected', meetings: 0, logo: '💬' },
  ];

  const availableIntegrations = [
    { name: 'MS Teams', description: 'Microsoft collaboration platform', logo: '👥' },
    { name: 'Notion', description: 'All-in-one workspace', logo: '📝' },
    { name: 'Asana', description: 'Project management tool', logo: '✓' },
    { name: 'Jira', description: 'Issue tracking software', logo: '🎯' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-white mb-1 flex items-center gap-2">
            <Puzzle className="w-6 h-6 text-purple-400" />
            Integrations
          </h2>
          <p className="text-gray-400">Connect your favorite tools to Meet AI</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Connected</div>
          <div className="text-white text-2xl">3</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Available</div>
          <div className="text-white text-2xl">12</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Total Syncs</div>
          <div className="text-white text-2xl">1,245</div>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-purple-500/30 transition-all">
          <div className="text-gray-400 text-sm mb-1">Last Sync</div>
          <div className="text-white text-2xl">2m</div>
        </div>
      </div>

      {/* Connected Integrations */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h3 className="text-white text-xl mb-6">Connected Integrations</h3>
        <div className="space-y-4">
          {connectedIntegrations.map((integration) => (
            <div key={integration.name} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-green-500/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-2xl">
                  {integration.logo}
                </div>
                <div>
                  <h4 className="text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                    {integration.name}
                  </h4>
                  <p className="text-gray-400 text-sm">{integration.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {integration.meetings > 0 && (
                  <div className="text-right">
                    <div className="text-white">{integration.meetings}</div>
                    <div className="text-gray-400 text-xs">meetings synced</div>
                  </div>
                )}
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
                <button className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 text-sm transition-all">
                  Settings
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Integrations */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h3 className="text-white text-xl mb-6">Available Integrations</h3>
        <div className="grid grid-cols-2 gap-4">
          {availableIntegrations.map((integration) => (
            <div key={integration.name} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-purple-500/30 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-2xl">
                  {integration.logo}
                </div>
                <div>
                  <h4 className="text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                    {integration.name}
                  </h4>
                  <p className="text-gray-400 text-sm">{integration.description}</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                <Plus className="w-4 h-4" />
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
