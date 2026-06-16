import { ForecastItem } from '../types';
import { getWeatherIcon } from '../utils';

interface ForecastCardProps {
  forecastList: ForecastItem[];
}

export default function ForecastCard({ forecastList }: ForecastCardProps) {
  return (
    <div id="forecast-panel" className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
          5-Day Forecast
        </h3>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">Daily outlooks</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {forecastList.map((item, index) => {
          // Format date to: Month Day, e.g. "Jun 16"
          let displayDate = item.date;
          try {
            const dateObj = new Date(item.date + 'T12:00:00');
            displayDate = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
          } catch {}

          return (
            <div
              key={item.date}
              id={`forecast-card-${index}`}
              className="flex flex-col items-center justify-between p-4 bg-white/70 dark:bg-white/5 border border-white/40 dark:border-white/10 rounded-2xl backdrop-blur-md shadow-sm hover:shadow-md hover:border-indigo-505/20 dark:hover:border-indigo-500/20 transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Day of week */}
              <div className="text-center w-full">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-550 uppercase tracking-wider block font-mono">
                  {item.dayOfWeek}
                </span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5 block font-sans">
                  {displayDate}
                </span>
              </div>

              {/* Weather Condition Icon */}
              <div className="my-5 p-3.5 bg-slate-50/70 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                {getWeatherIcon(item.conditionId, 36)}
              </div>

              {/* Temperature limits */}
              <div className="w-full text-center">
                <div className="flex justify-center items-center gap-2 mb-1.5">
                  <span className="text-sm font-bold text-slate-800 dark:text-white font-mono">
                    {item.tempMax}°
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-500 font-mono">
                    {item.tempMin}°
                  </span>
                </div>
                
                {/* Condition label */}
                <span className="inline-block text-[10px] font-semibold text-indigo-650 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-550/10 px-2.5 py-0.5 rounded-full border border-indigo-500/15">
                  {item.condition}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
