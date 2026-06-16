import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onChange: (theme: 'light' | 'dark') => void;
}

export default function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const toggleTheme = () => {
    onChange(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className={`relative inline-flex h-9 w-18 items-center rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/50 ${
        theme === 'dark' ? 'bg-slate-800 border border-slate-700/60' : 'bg-slate-200 border border-slate-300'
      }`}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Switch theme</span>
      <span
        className={`absolute left-0.5 transform rounded-full p-1 transition-transform flex items-center justify-center h-8 w-8 ${
          theme === 'dark'
            ? 'translate-x-9 bg-sky-500/20 text-sky-400 border border-sky-450/40'
            : 'translate-x-0.5 bg-white text-amber-500 shadow-sm'
        }`}
      >
        {theme === 'dark' ? (
          <Moon size={14} className="animate-pulse" />
        ) : (
          <Sun size={14} className="hover:rotate-45 transition-transform" />
        )}
      </span>
      <span className="absolute left-2.5 text-[9px] font-mono tracking-wider text-slate-500 select-none pointer-events-none uppercase">
        {theme === 'dark' ? 'dark' : 'light'}
      </span>
    </button>
  );
}
