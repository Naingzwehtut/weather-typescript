import { useState, useEffect } from 'react';
import { CurrentWeather, ForecastItem, HourlyForecast } from '../types';
import { WeatherService } from '../services/WeatherService';
import { LocalStorageService } from '../services/LocalStorageService';
import WeatherSearch from '../components/WeatherSearch';
import CurrentWeatherCard from '../components/CurrentWeatherCard';
import ForecastCard from '../components/ForecastCard';
import WeatherChart from '../components/WeatherChart';
import FavoriteCities from '../components/FavoriteCities';
import { 
  TrendingUp, 
  TrendingDown, 
  Percent, 
  Wind, 
  Activity, 
  CalendarCheck,
  AlertTriangle,
  Lightbulb,
  CloudSun
} from 'lucide-react';

interface HomeProps {
  apiKey: string;
}

export default function Home({ apiKey }: HomeProps) {
  const [city, setCity] = useState('Kyoto');
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  
  // Real-time local date and time state
  const [currentTime, setCurrentTime] = useState('');
  
  // Favorites list state loaded from localStorage
  const [favorites, setFavorites] = useState<string[]>(() => LocalStorageService.getFavorites());

  // Update time clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch weather data whenever the city or API Key changes
  const fetchWeather = async (targetCity: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await WeatherService.getWeatherData(targetCity, apiKey);
      setCurrentWeather(data.current);
      setForecast(data.forecast);
      setHourlyForecast(data.hourly);
      setIsDemo(data.isDemo);
      setCity(data.current.cityName); // Normalize city spelling
    } catch (err: any) {
      setError(err.message || 'An error occurred while retrieving weather data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, [apiKey]);

  // Handle addition of favoritings
  const handleAddFavorite = (cityName: string) => {
    if (!cityName) return;
    const normalized = cityName.charAt(0).toUpperCase() + cityName.slice(1);
    if (!favorites.some(fav => fav.toLowerCase() === normalized.toLowerCase())) {
      const updated = [...favorites, normalized];
      setFavorites(updated);
      LocalStorageService.saveFavorites(updated);
    }
  };

  // Handle removing favoriting bookmarks
  const handleRemoveFavorite = (cityName: string) => {
    const updated = favorites.filter(fav => fav.toLowerCase() !== cityName.toLowerCase());
    setFavorites(updated);
    LocalStorageService.saveFavorites(updated);
  };

  const handleSelectFavorite = (selectedCity: string) => {
    setCity(selectedCity);
    fetchWeather(selectedCity);
  };

  const handleSearch = (searchCity: string) => {
    fetchWeather(searchCity);
  };

  // Calculate statistics from forecast array
  const hasStatistics = forecast.length > 0;
  const highestTemp = hasStatistics ? Math.max(...forecast.map(f => f.tempMax)) : 0;
  const lowestTemp = hasStatistics ? Math.min(...forecast.map(f => f.tempMin)) : 0;
  
  const avgTemp = hasStatistics 
    ? Math.round(forecast.reduce((sum, f) => sum + f.averageTemp, 0) / forecast.length) 
    : 0;

  const avgHumidity = hasStatistics 
    ? Math.round(forecast.reduce((sum, f) => sum + f.humidity, 0) / forecast.length) 
    : 0;

  const avgWindSpeed = hasStatistics 
    ? Math.round(forecast.reduce((sum, f) => sum + f.windSpeed, 0) / forecast.length) 
    : 0;

  return (
    <div id="home-view" className="space-y-6 animate-fade-in">
      
      {/* Top Banner section containing dynamic search & local clock */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/40 dark:bg-slate-900/10 p-4 border border-white/50 dark:border-slate-800/10 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <CalendarCheck size={20} className="text-sky-505 shrink-0" />
          <div>
            <h2 className="text-xs font-bold font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase leading-none">
              Operational Time (Local)
            </h2>
            <span id="live-clock" className="text-sm font-semibold font-mono text-slate-700 dark:text-slate-300 mt-1 block">
              {currentTime || 'Loading Time...'}
            </span>
          </div>
        </div>

        {/* Demo data notice */}
        {isDemo && !loading && (
          <div className="flex items-center gap-2.5 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 px-4.5 py-1.5 rounded-full text-amber-700 dark:text-amber-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            <span className="font-mono uppercase tracking-wide text-[10px]">Demo Mode Active</span>
            <span className="hidden leading-normal md:inline text-xs font-medium border-l border-amber-450/30 pl-2">
              Viewing simulated weather data. Enter an API key inSettings for live updates.
            </span>
          </div>
        )}
      </div>

      {/* Main Search Component */}
      <WeatherSearch onSearch={handleSearch} loading={loading} />

      {/* Error Output dialog */}
      {error && !loading && (
        <div 
          id="search-error-banner" 
          className="flex items-start gap-3 p-4 bg-rose-500/15 border border-rose-500/20 text-rose-700 dark:text-rose-400 rounded-2xl animate-fade-in"
        >
          <AlertTriangle size={20} className="shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold">Query Error</h4>
            <p className="text-xs mt-1 leading-relaxed opacity-90">{error}</p>
          </div>
        </div>
      )}

      {/* Quick Favorite buttons */}
      <FavoriteCities 
        favorites={favorites} 
        currentCityName={currentWeather?.cityName}
        onSelect={handleSelectFavorite}
        onRemove={handleRemoveFavorite}
        onAdd={handleAddFavorite}
      />

      {/* Loading Spinner Overlays */}
      {loading ? (
        <div id="loading-overlay" className="flex flex-col items-center justify-center p-32 space-y-4">
          <div className="relative flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-4 border-sky-100 border-t-sky-500 animate-spin" />
            <CloudSun size={24} className="absolute text-sky-505 animate-pulse" />
          </div>
          <span className="text-xs font-bold font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 animate-pulse">
            Retrieving meteorological records...
          </span>
        </div>
      ) : (
        /* Render Weather Panel contents if valid data is present */
        currentWeather && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left section: Current Observation details */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Current Weather report card */}
              <CurrentWeatherCard weather={currentWeather} />

              {/* Temperature Trend SVG Chart Widget */}
              <WeatherChart hourlyData={hourlyForecast} />

              {/* Horizontal 5-day Forecast list */}
              <ForecastCard forecastList={forecast} />

            </div>

            {/* Right column: Weather Statistics Bento Panel */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Activity size={18} className="text-sky-500" />
                    Statistics Panel
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-404 text-slate-500">
                    5-day Metrics
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  
                  {/* Extreme Highest Temperature */}
                  <div className="p-4 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-3 bg-rose-500/10 text-rose-500 dark:text-rose-400 rounded-2xl group-hover:scale-105 transition-transform">
                      <TrendingUp size={22} className="animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-bold block">
                        Highest Temp
                      </span>
                      <span id="stat-highest-temp" className="text-xl font-bold font-mono text-slate-800 dark:text-white block mt-0.5">
                        {highestTemp}°C
                      </span>
                      <span className="text-[10px] text-slate-402 text-slate-400 mt-1 block leading-none">Record maximum limit</span>
                    </div>
                  </div>

                  {/* Extreme Lowest Temperature */}
                  <div className="p-4 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-3 bg-blue-500/10 text-blue-500 dark:text-blue-400 rounded-2xl group-hover:scale-105 transition-transform">
                      <TrendingDown size={22} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-bold block">
                        Lowest Temp
                      </span>
                      <span id="stat-lowest-temp" className="text-xl font-bold font-mono text-slate-800 dark:text-white block mt-0.5">
                        {lowestTemp}°C
                      </span>
                      <span className="text-[10px] text-slate-402 text-slate-400 mt-1 block leading-none">Record minimum limit</span>
                    </div>
                  </div>

                  {/* Numerical Average Temperature */}
                  <div className="p-4 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-3 bg-amber-500/10 text-amber-500 dark:text-amber-400 rounded-2xl group-hover:scale-105 transition-transform">
                      <Activity size={22} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-bold block">
                        Average Temp
                      </span>
                      <span id="stat-avg-temp" className="text-xl font-bold font-mono text-slate-800 dark:text-white block mt-0.5">
                        {avgTemp}°C
                      </span>
                      <span className="text-[10px] text-slate-402 text-slate-400 mt-1 block leading-none">Thermal baseline value</span>
                    </div>
                  </div>

                  {/* Avg Humidity percentage */}
                  <div className="p-4 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-3 bg-teal-500/10 text-teal-500 dark:text-teal-400 rounded-2xl group-hover:scale-105 transition-transform">
                      <Percent size={22} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-bold block">
                        Avg Humidity
                      </span>
                      <span id="stat-avg-humidity" className="text-xl font-bold font-mono text-slate-800 dark:text-white block mt-0.5">
                        {avgHumidity}%
                      </span>
                      <span className="text-[10px] text-slate-402 text-slate-400 mt-1 block leading-none">Moisture content mean</span>
                    </div>
                  </div>

                  {/* Avg Wind Speed */}
                  <div className="p-4 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group">
                    <div className="p-3 bg-sky-500/10 text-sky-550 dark:text-sky-400 rounded-2xl group-hover:scale-105 transition-transform">
                      <Wind size={22} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-bold block">
                        Avg Wind
                      </span>
                      <span id="stat-avg-wind" className="text-xl font-bold font-mono text-slate-800 dark:text-white block mt-0.5">
                        {avgWindSpeed} km/h
                      </span>
                      <span className="text-[10px] text-slate-402 text-slate-400 mt-1 block leading-none">Prevalent vector velocity</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Weather intelligence insights box */}
              <div className="relative overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-sky-500/10 border border-indigo-500/10 space-y-3 shadow-inner">
                <div className="absolute -left-10 -bottom-10 w-24 h-24 rounded-full bg-cyan-400/10 blur-2xl pointer-events-none" />
                <h4 className="text-sm font-bold text-indigo-750 dark:text-indigo-400 flex items-center gap-1.5 leading-none">
                  <Lightbulb size={16} className="text-amber-500" />
                  Meteorological Synopsis
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  The current trends for <strong>{city}</strong> indicate a forecast mean thermal intensity of approximately <strong>{avgTemp}°C</strong> with peak wind thresholds capping around <strong>{avgWindSpeed} km/h</strong>.
                  {avgHumidity > 70 
                    ? " Evaporative load values represent elevated dampness; rain-shields are recommended." 
                    : " Normal parameters support comfortable thermal moisture profiles; excellent conditions for sightseeing."}
                </p>
              </div>

            </div>

          </div>
        )
      )}
    </div>
  );
}
