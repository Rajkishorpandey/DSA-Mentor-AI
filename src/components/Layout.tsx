import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Sparkles, LogOut } from 'lucide-react';
import { getCurrentUser, logout } from '../utils/auth';

export default function Layout() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleDisconnect = () => {
    logout();
    navigate('/login');
  };

  const username = currentUser?.username || 'Guest';
  const initial = username.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col lg:flex-row antialiased">
      {/* Side Navigation Block */}
      <Sidebar />

      {/* Main Area Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Global Hub Ribbon */}
        <header className="bg-white border-b border-zinc-200 px-6 py-3.5 flex items-center justify-between shadow-xs sticky top-0 z-40 shrink-0">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-indigo-650 rounded-full inline-block shrink-0 animate-ping" />
            <span>Interactive Active Session: {username}</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-zinc-700">
            <div className="hidden sm:flex items-center gap-1 bg-yellow-50 text-yellow-800 border border-yellow-150 px-2.5 py-0.5 rounded-full text-[10px] font-mono leading-none">
              <Sparkles className="w-3 h-3 fill-yellow-600 shrink-0" />
              <span>DIAGNOSTICS: ONLINE</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-slate-500 select-none">Secure Token Client</span>
                <span className="w-7 h-7 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 font-bold font-mono flex items-center justify-center text-xs shadow-xs" title={currentUser?.email}>
                  {initial}
                </span>
              </div>
              
              <button
                onClick={handleDisconnect}
                className="flex items-center gap-1 text-rose-650 hover:text-rose-750 bg-rose-50/50 hover:bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg text-[10px] font-mono transition-colors font-bold uppercase active:scale-95"
                title="Invalidate local JWT token session"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Disconnect</span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Node Container */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          <Outlet />
        </main>

        {/* Technical Footer Summary info */}
        <footer className="border-t border-zinc-200 bg-white/60 px-8 py-5 text-center text-[11px] text-zinc-400 font-mono flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
          <span>Standard: RFC 7519 JWN Filters | SEC_TLS SSL Secured</span>
          <span>DSA Mentor AI Ecosystem • Active Sandbox Prototype</span>
        </footer>

      </div>
    </div>
  );
}
