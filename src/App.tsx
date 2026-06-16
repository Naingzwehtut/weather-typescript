import { useState, useEffect } from 'react';
import { LocalStorageService } from './services/LocalStorageService';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Settings from './pages/Settings';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'settings'>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => LocalStorageService.getTheme());
  const [apiKey, setApiKey] = useState<string>(() => LocalStorageService.getApiKey());

  // Apply dark class to document element for Tailwind dark styling
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    LocalStorageService.saveTheme(theme);
  }, [theme]);

  const handleApiKeyChange = (newKey: string) => {
    setApiKey(newKey);
  };

  const userEmail = "naingzwehtut123@gmail.com"; // Passed in system context

  return (
    <div 
      id="app-root-viewport"
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col lg:flex-row transition-colors duration-300 font-sans"
    >
      {/* Decorative absolute ambient color circles for background glow (Glassmorphism look) */}
      <div className="fixed -top-24 -right-24 w-[500px] h-[500px] bg-indigo-600/10 dark:bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed -bottom-24 -left-24 w-[400px] h-[400px] bg-blue-600/10 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Responsive Left Navigation Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        theme={theme}
        onThemeChange={setTheme}
        email={userEmail}
      />

      {/* Main Viewport scroll container */}
      <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-y-auto max-h-screen">
        {activePage === 'home' ? (
          <Home apiKey={apiKey} />
        ) : (
          <Settings onApiKeyChange={handleApiKeyChange} />
        )}
      </main>
    </div>
  );
}
