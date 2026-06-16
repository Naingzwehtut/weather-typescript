import React, { useState, useRef, useEffect } from 'react';
import { HourlyForecast } from '../types';
import { Clock, Thermometer } from 'lucide-react';

interface WeatherChartProps {
  hourlyData: HourlyForecast[];
}

export default function WeatherChart({ hourlyData }: WeatherChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState(500);
  const containerRef = useRef<HTMLDivElement>(null);

  // ResizeObserver to ensure the canvas/SVG matches container sizes responsively
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  if (!hourlyData || hourlyData.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-slate-400">
        No temperature data available
      </div>
    );
  }

  // Visual layout constants
  const padding = { top: 30, right: 24, bottom: 30, left: 24 };
  const height = 220;

  // Temperature extrema for rendering boundaries
  const temps = hourlyData.map(d => d.temp);
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const tempRange = maxTemp - minTemp === 0 ? 1 : maxTemp - minTemp;
  
  // Padding extreme limits a bit
  const yMaxLimit = maxTemp + 1;
  const yMinLimit = minTemp - 1;
  const yRange = yMaxLimit - yMinLimit;

  // Map data to coordinates
  const points = hourlyData.map((d, index) => {
    const x = padding.left + (index / (hourlyData.length - 1)) * (containerWidth - padding.left - padding.right);
    // Y maps inverted so higher temp is near the top
    const yVal = height - padding.bottom;
    const yFactor = (d.temp - yMinLimit) / yRange;
    const y = padding.top + (1 - yFactor) * (height - padding.top - padding.bottom);
    return { x, y, data: d };
  });

  // Polyline coordinates string
  const polylinePath = points.map(p => `${p.x},${p.y}`).join(' ');

  // SVG Area path (closing the polygon down to bottom axis)
  const yBottom = height - padding.bottom;
  const areaPath = points.length > 0 
    ? `M ${points[0].x} ${yBottom} L ${polylinePath} L ${points[points.length - 1].x} ${yBottom} Z`
    : '';

  // Get active data detail
  const activeData = activeIndex !== null ? points[activeIndex] : null;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    // Find closest point by X coordinate
    let closestIndex = 0;
    let minDistance = Infinity;

    points.forEach((p, idx) => {
      const dist = Math.abs(p.x - mouseX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  return (
    <div id="weather-chart-container" ref={containerRef} className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Clock size={18} className="text-indigo-500" />
          Hourly Outlook & Trends
        </h3>
        <span className="text-xs bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-lg font-mono">
          Interactive Zoom
        </span>
      </div>

      <div 
        className="relative overflow-hidden rounded-3xl bg-white/70 dark:bg-white/5 border border-white/40 dark:border-white/10 p-4 md:p-6 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <svg 
          className="w-full select-none cursor-crosshair overflow-visible"
          height={height}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            {/* Area fill gradient */}
            <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.00" />
            </linearGradient>
            
            {/* Stroke glow */}
            <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Gridlines */}
          {Array.from({ length: 4 }).map((_, idx) => {
            const ratio = idx / 3;
            // Y position
            const y = padding.top + ratio * (height - padding.top - padding.bottom);
            const val = Math.round(yMaxLimit - ratio * yRange);
            return (
              <g key={idx} className="opacity-40 dark:opacity-20">
                <line 
                  x1={padding.left} 
                  y1={y} 
                  x2={containerWidth - padding.right} 
                  y2={y} 
                  stroke="currentColor" 
                  strokeDasharray="4 4"
                  className="text-slate-400 dark:text-slate-600"
                />
                <text 
                  x={padding.left - 8} 
                  y={y + 4} 
                  textAnchor="end" 
                  className="text-[9px] font-mono fill-slate-400 dark:fill-slate-500 font-semibold"
                >
                  {val}°
                </text>
              </g>
            );
          })}

          {/* Area under the curve */}
          {areaPath && (
            <path d={areaPath} fill="url(#chart-area-grad)" />
          )}

          {/* Main line path */}
          {polylinePath && (
            <path 
              d={`M ${polylinePath}`} 
              fill="none" 
              stroke="#6366f1" 
              strokeWidth="3.5" 
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow-effect)"
            />
          )}

          {/* Labels on X-axis (Timeline) */}
          {points.map((p, idx) => (
            <g key={idx}>
              {/* Highlight Timeline on hover */}
              <text 
                x={p.x} 
                y={height - 8} 
                textAnchor="middle" 
                className={`text-[10px] font-mono font-bold transition-all duration-200 ${
                  activeIndex === idx 
                    ? 'fill-indigo-500 scale-105' 
                    : 'fill-slate-400 dark:fill-slate-500'
                }`}
              >
                {p.data.time}
              </text>
            </g>
          ))}

          {/* Small invisible markers for clean layout nodes */}
          {points.map((p, idx) => (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={activeIndex === idx ? 7 : 4}
              className={`transition-all duration-150 ${
                activeIndex === idx 
                  ? 'fill-white stroke-sky-500 stroke-3'
                  : 'fill-sky-450 stroke-white dark:stroke-slate-900 stroke-1.5'
              }`}
            />
          ))}

          {/* Interactive tracking line */}
          {activeData && (
            <line
              x1={activeData.x}
              y1={padding.top}
              x2={activeData.x}
              y2={height - padding.bottom}
              stroke="#cbd5e1"
              className="dark:stroke-slate-700 pointer-events-none"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          )}
        </svg>

        {/* Hover weather tooltip display */}
        <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs font-mono">
          {activeData ? (
            <div className="flex items-center gap-3 animate-fade-in text-slate-700 dark:text-slate-300">
              <span className="bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 px-2 py-0.5 rounded-md font-semibold">
                {activeData.data.time}
              </span>
              <span className="flex items-center gap-1">
                <Thermometer size={14} className="text-amber-500" />
                <span className="font-bold">{activeData.data.temp}°C</span>
              </span>
              <span className="text-slate-400">({activeData.data.condition})</span>
            </div>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 italic">
              ✨ Hover over nodes for timed analysis
            </span>
          )}

          <div className="text-slate-400 dark:text-slate-500 text-[10px]">
             Span: 24 Hours
          </div>
        </div>
      </div>
    </div>
  );
}
