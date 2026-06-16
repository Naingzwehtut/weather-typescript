import { CurrentWeather } from '../types';
import { getWeatherIcon, formatUnixTime, capitalize } from '../utils';
import { 
  Wind, 
  Droplets, 
  Compass, 
  Eye, 
  Sunrise, 
  Sunset, 
  ThermometerSun, 
  MapPin,
  Calendar
} from 'lucide-react';

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
}

export default function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  return (
    <div 
      id="current-weather-card" 
      className="relative overflow-hidden rounded-3xl bg-white/70 dark:bg-white/5 border border-white/40 dark:border-white/10 p-6 md:p-8 backdrop-blur-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:border-indigo-500/30"
    >
      {/* Background soft radial ambient glow */}
      <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full bg-gradient-to-br from-indigo-600/15 to-blue-500/10 blur-3xl pointer-events-none" />
      
      {/* City, Country & Time Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-white/10 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <MapPin size={18} className="text-indigo-500" />
            <h2 id="current-weather-city" className="text-2xl font-bold tracking-tight">
              {weather.cityName}, <span className="font-semibold text-slate-500 dark:text-slate-400">{weather.country}</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5 font-mono">
            <Calendar size={13} />
            Computed at: {weather.dateTimeStr}
          </p>
        </div>
        
        <div className="inline-flex items-center gap-3 bg-indigo-500/10 dark:bg-indigo-500/15 px-4 py-1.5 rounded-full border border-indigo-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 font-mono tracking-wide uppercase">
            Live Overview
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Main large temperature panel */}
        <div className="lg:col-span-5 flex items-center gap-6">
          <div className="p-4 bg-sky-500/5 dark:bg-slate-800/50 rounded-2xl border border-sky-400/10 shadow-inner flex items-center justify-center">
            {getWeatherIcon(weather.conditionId, 72, "animate-bounce-slow")}
          </div>
          <div>
            <div className="flex items-start">
              <span id="current-temp" className="text-6xl md:text-7xl font-sans font-extrabold tracking-tighter text-slate-800 dark:text-white">
                {weather.temp}
              </span>
              <span className="text-3xl font-medium text-sky-550 dark:text-sky-400 ml-1 mt-1">°C</span>
            </div>
            <p id="current-desc" className="text-base font-semibold text-slate-700 dark:text-slate-250 mt-1">
              {capitalize(weather.description)}
            </p>
          </div>
        </div>
        {/* Dynamic observations grid */}
        <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-4">
          
          {/* Feels Like */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-amber-500 dark:text-amber-400 bg-amber-500/10 p-2 rounded-xl animate-pulse">
              <ThermometerSun size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Feels Like</p>
              <p id="current-feels-like" className="text-sm font-semibold text-slate-800 dark:text-white font-mono">{weather.feelsLike}°C</p>
            </div>
          </div>

          {/* Humidity */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-blue-500 dark:text-blue-400 bg-blue-500/10 p-2 rounded-xl">
              <Droplets size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Humidity</p>
              <p id="current-humidity" className="text-sm font-semibold text-slate-800 dark:text-white font-mono">{weather.humidity}%</p>
            </div>
          </div>

          {/* Wind Speed */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-teal-500 dark:text-teal-400 bg-teal-500/10 p-2 rounded-xl">
              <Wind size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Wind Speed</p>
              <p id="current-wind" className="text-sm font-semibold text-slate-800 dark:text-white font-mono">{weather.windSpeed} km/h</p>
            </div>
          </div>

          {/* Pressure */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-indigo-505 dark:text-indigo-400 bg-indigo-500/10 p-2 rounded-xl">
              <Compass size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Pressure</p>
              <p id="current-pressure" className="text-sm font-semibold text-slate-800 dark:text-white font-mono">{weather.pressure} hPa</p>
            </div>
          </div>

          {/* Visibility */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 p-2 rounded-xl">
              <Eye size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Visibility</p>
              <p id="current-visibility" className="text-sm font-semibold text-slate-800 dark:text-white font-mono">{weather.visibility} km</p>
            </div>
          </div>

          {/* Max/Min temp indicator */}
          <div className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/5 border border-slate-100 dark:border-white/5 p-3.5 rounded-2xl hover:bg-white dark:hover:bg-white/10 transition-colors">
            <div className="text-pink-550 dark:text-pink-405 bg-pink-500/10 p-2 rounded-xl">
              <ThermometerSun size={18} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Extremes</p>
              <p id="current-extremes" className="text-xs font-semibold text-slate-800 dark:text-white font-mono">
                {weather.tempMin}° / {weather.tempMax}°
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Sunrise & Sunset Row */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-200/50 dark:border-white/10">
        <div className="flex items-center gap-3 bg-amber-500/[0.03] dark:bg-amber-500/[0.02] border border-amber-500/10 p-3 rounded-2xl">
          <Sunrise className="text-amber-500 dark:text-amber-400" size={20} />
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">Sunrise</span>
            <span id="current-sunrise" className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-mono">
              {formatUnixTime(weather.sunrise)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-indigo-500/[0.03] dark:bg-indigo-500/[0.02] border border-indigo-500/10 p-3 rounded-2xl">
          <Sunset className="text-indigo-500 dark:text-indigo-400" size={20} />
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">Sunset</span>
            <span id="current-sunset" className="text-sm font-semibold text-slate-700 dark:text-slate-300 font-mono">
              {formatUnixTime(weather.sunset)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
