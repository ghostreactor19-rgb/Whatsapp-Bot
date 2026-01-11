
import React, { useState, useEffect } from 'react';
import { AppView, SystemStats } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import ChatBot from './views/ChatBot';
import MediaLab from './views/MediaLab';
import CommandLib from './views/CommandLib';
import Settings from './views/Settings';
import DeployGuide from './views/DeployGuide';
import Plugins from './views/Plugins';
import ScanSession from './views/ScanSession';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [stats, setStats] = useState<SystemStats>({
    cpu: 8,
    ram: 312,
    uptime: '15d 12h 05m',
    activeUsers: 2840
  });

  // Mock stat updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: Math.floor(Math.random() * 15) + 2,
        ram: prev.ram + (Math.random() > 0.5 ? 1 : -1)
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard stats={stats} />;
      case AppView.CHAT: return <ChatBot />;
      case AppView.MEDIA: return <MediaLab />;
      case AppView.COMMANDS: return <CommandLib onTestCommand={() => setCurrentView(AppView.CHAT)} />;
      case AppView.PLUGINS: return <Plugins />;
      case AppView.SCAN: return <ScanSession />;
      case AppView.SETTINGS: return <Settings />;
      case AppView.DEPLOY: return <DeployGuide />;
      default: return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden selection:bg-blue-500/30">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#020617] via-[#020617] to-blue-900/10 custom-scrollbar">
        <header className="sticky top-0 z-20 flex items-center justify-between px-10 py-5 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center gap-4">
             <div className="hidden md:block">
              <h1 className="text-xl font-black tracking-tight text-white uppercase italic">
                {currentView.replace('-', ' ')}
              </h1>
              <p className="text-[10px] font-black text-blue-500 tracking-[0.3em] uppercase">Mad-IQ from 237</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-900/50 border border-white/5 shadow-inner">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
              </div>
              <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">Engine Live</span>
            </div>
            <button 
              onClick={() => setCurrentView(AppView.SETTINGS)}
              className="p-3 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10 text-slate-400 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </header>
        <div className="p-10 pb-20">
          {renderView()}
        </div>
        <footer className="px-10 py-8 text-center border-t border-white/5 bg-slate-950/50 backdrop-blur-xl">
           <div className="flex flex-col items-center gap-2">
            <span className="text-slate-500 text-[9px] font-black tracking-[0.5em] uppercase">Built & Fortified by Mad-IQ from 237</span>
            <span className="text-blue-500/50 text-[8px] font-bold">Porté Loco237 • Cameroon Elite Dev Division</span>
           </div>
        </footer>
      </main>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
