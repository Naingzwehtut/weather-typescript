import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function WeatherSearch({ onSearch, loading }: WeatherSearchProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !loading) {
      onSearch(query.trim());
    }
  };

  return (
    <form id="weather-search-form" onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center w-full">
        <label htmlFor="city-search" className="sr-only">Search City</label>
        <div className="absolute left-4 text-slate-400 pointer-events-none">
          <Search size={18} />
        </div>
        <input
          id="city-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search weather by city name (e.g. Kyoto, London, Barcelona)..."
          disabled={loading}
          className="w-full pl-12 pr-32 py-3.5 bg-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-400 border border-slate-300/50 dark:border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-505/50 focus:border-indigo-500 backdrop-blur-md transition-all text-sm shadow-sm font-sans"
        />
        <button
          id="city-search-submit"
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-2.5 px-5 py-2 hover:scale-[1.02] active:scale-[0.98] border border-indigo-500 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:bg-slate-450 disabled:border-slate-450 text-white rounded-xl text-xs font-semibold font-sans uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
        >
          {loading ? (
            <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          ) : 'Search'}
        </button>
      </div>
    </form>
  );
}
