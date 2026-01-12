import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { GeneralStats } from './components/GeneralStats';
import { PlatformsCard } from './components/PlatformsCard';
import { SentimentsCard } from './components/SentimentsCard';
import { TimeSpentCard } from './components/TimeSpentCard';
import { TalkListenCard } from './components/TalkListenCard';
import { HomePage } from './components/pages/HomePage';
import { MeetingsPage } from './components/pages/MeetingsPage';
import { SnippetsPage } from './components/pages/SnippetsPage';
import { ActionItemsPage } from './components/pages/ActionItemsPage';
import { AITagsPage } from './components/pages/AITagsPage';
import { MembersPage } from './components/pages/MembersPage';
import { IntegrationsPage } from './components/pages/IntegrationsPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { useState } from 'react';

export default function App() {
  const [activePage, setActivePage] = useState('Analytics');

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <HomePage />;
      case 'Meetings':
        return <MeetingsPage />;
      case 'Snippets':
        return <SnippetsPage />;
      case 'Action Items':
        return <ActionItemsPage />;
      case 'AI Tags':
        return <AITagsPage />;
      case 'Members':
        return <MembersPage />;
      case 'Integrations':
        return <IntegrationsPage />;
      case 'Settings':
        return <SettingsPage />;
      case 'Analytics':
      default:
        return (
          <div className="grid grid-cols-12 gap-6">
            {/* General Stats - Full width */}
            <div className="col-span-8">
              <GeneralStats />
            </div>
            
            {/* Right column */}
            <div className="col-span-4 space-y-6">
              <PlatformsCard />
              <SentimentsCard />
            </div>
            
            {/* Bottom row */}
            <div className="col-span-6">
              <TimeSpentCard />
            </div>
            
            <div className="col-span-6">
              <TalkListenCard />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activePage={activePage} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}