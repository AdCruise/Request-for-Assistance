import { Settings, User, Bell, Lock, Palette, Zap } from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl text-white mb-1 flex items-center gap-2">
          <Settings className="w-6 h-6 text-purple-400" />
          Settings
        </h2>
        <p className="text-gray-400">Manage your workspace preferences</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Profile Settings */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-purple-400" />
              <h3 className="text-white text-xl">Profile Settings</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Full Name</label>
                <input
                  type="text"
                  defaultValue="Brandon Lee"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-purple-500/50 transition-all"
                />
              </div>
              
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Email</label>
                <input
                  type="email"
                  defaultValue="brandon@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-purple-500/50 transition-all"
                />
              </div>
              
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Role</label>
                <input
                  type="text"
                  defaultValue="Product Manager"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-purple-500/50 transition-all"
                />
              </div>
              
              <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                Save Changes
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Bell className="w-5 h-5 text-purple-400" />
              <h3 className="text-white text-xl">Notifications</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white mb-1">Meeting Reminders</div>
                  <div className="text-gray-400 text-sm">Get notified before meetings start</div>
                </div>
                <button className="w-12 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                </button>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-white mb-1">Action Item Updates</div>
                  <div className="text-gray-400 text-sm">Notifications for task assignments</div>
                </div>
                <button className="w-12 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                </button>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-white mb-1">AI Tag Suggestions</div>
                  <div className="text-gray-400 text-sm">Get AI-powered tag recommendations</div>
                </div>
                <button className="w-12 h-6 bg-white/10 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Settings */}
        <div className="space-y-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all group cursor-pointer">
            <Lock className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
              Privacy & Security
            </h3>
            <p className="text-gray-400 text-sm">Manage your data and security settings</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all group cursor-pointer">
            <Palette className="w-8 h-8 text-pink-400 mb-4" />
            <h3 className="text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
              Appearance
            </h3>
            <p className="text-gray-400 text-sm">Customize theme and display options</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all group cursor-pointer">
            <Zap className="w-8 h-8 text-yellow-400 mb-4" />
            <h3 className="text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
              AI Settings
            </h3>
            <p className="text-gray-400 text-sm">Configure AI features and preferences</p>
          </div>
        </div>
      </div>
    </div>
  );
}
