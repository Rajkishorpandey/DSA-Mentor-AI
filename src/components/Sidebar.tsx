import { NavLink } from 'react-router-dom';
import { 
  Activity, 
  Milestone, 
  Award, 
  Settings, 
  LayoutDashboard,
  Rocket,
  BookOpen,
  ShieldCheck
} from 'lucide-react';
import dsaLogo from '../assets/images/dsa_portal_logo_1781901805987.jpg';

export default function Sidebar() {
  const menuItems = [
    {
      name: 'Cognitive Analytics',
      path: '/',
      icon: LayoutDashboard,
      description: 'Dashboard Cockpit'
    },
    {
      name: 'Performance Analytics',
      path: '/analytics',
      icon: Activity,
      description: 'Accuracies & bottlenecks'
    },
    {
      name: 'Dynamic Roadmap',
      path: '/roadmap',
      icon: Milestone,
      description: 'Personalized pathways'
    },
    {
      name: 'Practice Problem Hub',
      path: '/problems',
      icon: BookOpen,
      description: 'Algorithmic exercises'
    },
    {
      name: 'Recruiter Simulator',
      path: '/interview',
      icon: Rocket,
      description: 'Whiteboard simulator'
    },

    {
      name: 'Competitors Board',
      path: '/leaderboard',
      icon: Award,
      description: 'Gamified rankings'
    },
    {
      name: 'Admin Panel',
      path: '/admin',
      icon: ShieldCheck,
      description: 'System configurations'
    },
    {
      name: 'Blueprint Spec Sheet',
      path: '/specs',
      icon: Settings,
      description: 'Architecture & code files'
    }
  ];

  return (
    <aside className="w-full lg:w-64 border-r border-zinc-200 bg-white shadow-xs p-5 flex flex-col gap-6 shrink-0 shrink-none">
      
      {/* Brand logo details header */}
      <div className="flex items-center gap-3 pb-4 border-b border-zinc-150">
        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md border border-zinc-100 flex items-center justify-center bg-zinc-900 shrink-0">
          <img 
            src={dsaLogo} 
            alt="DSA Mentor AI Logo" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer" 
          />
        </div>
        <div>
          <h1 className="text-sm font-black tracking-tight text-zinc-950 font-sans">DSA Mentor AI</h1>
          <span className="text-[9px] font-mono uppercase bg-indigo-50 border border-indigo-150 text-indigo-700 px-1.5 py-0.2 rounded font-bold">Portal Sandbox</span>
        </div>
      </div>

      {/* Main navigation options list */}
      <nav className="flex-1 space-y-1.5">
        <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block px-2.5 mb-2 tracking-widest">Main Modules</span>
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl transition-all border outline-none
                ${isActive 
                  ? 'bg-indigo-50/50 border-indigo-250 text-indigo-950 shadow-xs' 
                  : 'bg-transparent border-transparent text-zinc-550 hover:bg-zinc-50 hover:border-zinc-150 hover:text-zinc-900'}
              `}
            >
              <Icon className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold font-sans block leading-snug">{item.name}</span>
                <span className="text-[10px] text-zinc-400 block font-normal leading-none mt-0.5 truncate">{item.description}</span>
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer system details stats container */}
      <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 text-[10px] font-mono text-zinc-500 space-y-2 select-none shadow-inner">
        <div className="flex items-center justify-between">
          <span className="font-semibold uppercase text-zinc-400 tracking-wider">Container Protocol</span>
          <span className="text-indigo-600 font-bold shrink-0">ONLINE</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Engine Engine</span>
          <span className="text-zinc-650">Java 21 / Spring</span>
        </div>
        <div className="flex items-center justify-between">
          <span>SDK Integrations</span>
          <span className="text-zinc-650 font-semibold">Gemini 2.5</span>
        </div>
      </div>

    </aside>
  );
}
