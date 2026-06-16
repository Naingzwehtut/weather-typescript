import { LayoutDashboard, Settings, CloudSun, User } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface SidebarProps {
  activePage: 'home' | 'settings';
  onNavigate: (page: 'home' | 'settings') => void;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  email?: string;
}

export default function Sidebar({
  activePage,
  onNavigate,
  theme,
  onThemeChange,
  email
}: SidebarProps) {
  return (
    <aside 
      id="dashboard-sidebar" 
      className="w-full lg:w-64 lg:min-h-screen bg-white/55 dark:bg-slate-950/45 border-b lg:border-b-0 lg:border-r border-slate-200/50 dark:border-white/10 p-4 lg:p-6 backdrop-blur-xl flex lg:flex-col justify-between items-center lg:items-stretch gap-4 shadow-sm"
    >
      <div className="flex lg:flex-col w-full gap-6 items-center lg:items-stretch justify-between lg:justify-start">
        {/* Logo / Header Branding */}
        <div className="flex items-center gap-3 select-none">
          <div className="bg-gradient-to-tr from-indigo-500 to-blue-600 p-2.5 rounded-2xl shadow-lg flex items-center justify-center text-white">
            <CloudSun size={22} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight">
              Aura Weather
            </h1>
            <span className="text-[10px] font-mono tracking-wider font-bold text-indigo-600 dark:text-indigo-400 block uppercase">
              Dashboard v9
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex lg:flex-col gap-1.5 lg:mt-6 w-auto lg:w-full">
          {/* Dashboard Home */}
          <button
            id="nav-home"
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activePage === 'home'
                ? 'bg-indigo-600 dark:bg-indigo-500/80 text-white font-bold shadow-lg shadow-indigo-500/20 border-b border-indigo-700/30 dark:border-indigo-400/20'
                : 'text-slate-650 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5'
            }`}
          >
            <LayoutDashboard size={15} />
            <span className="hidden lg:inline">Overview</span>
          </button>

          {/* Settings Page */}
          <button
            id="nav-settings"
            onClick={() => onNavigate('settings')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activePage === 'settings'
                ? 'bg-indigo-600 dark:bg-indigo-500/80 text-white font-bold shadow-lg shadow-indigo-500/20 border-b border-indigo-700/30 dark:border-indigo-400/20'
                : 'text-slate-650 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/5'
            }`}
          >
            <Settings size={15} />
            <span className="hidden lg:inline">Settings</span>
          </button>
        </nav>
      </div>

      {/* Sidebar Footer options */}
      <div className="hidden lg:flex flex-col gap-5 mt-auto border-t border-slate-200/50 dark:border-white/10 pt-5">
        {/* Theme select item */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            Color Scheme
          </span>
          <ThemeToggle theme={theme} onChange={onThemeChange} />
        </div>

        {/* User email metadata (passed from container if available) */}
        {email && (
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 p-2.5 border border-slate-200/40 dark:border-white/10 rounded-xl">
            <div className="bg-slate-200 dark:bg-slate-800 p-1.5 rounded-lg text-slate-500 dark:text-slate-400">
              <User size={13} />
            </div>
            <div className="overflow-hidden">
              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">Operator</span>
              <span className="text-[10px] truncate block font-bold text-slate-700 dark:text-slate-400 font-mono">
                {email}
              </span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
