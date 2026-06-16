import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudDrizzle, 
  Snowflake, 
  CloudFog, 
  HelpCircle
} from 'lucide-react';

/**
 * Utility to map OpenWeatherMap condition id to clean Lucide icons.
 */
export function getWeatherIcon(conditionId: number, size = 32, className = "text-sky-400"): React.ReactNode {
  if (conditionId >= 200 && conditionId < 300) {
    return React.createElement(CloudLightning, { size, className: `${className} text-amber-500` });
  }
  if (conditionId >= 300 && conditionId < 400) {
    return React.createElement(CloudDrizzle, { size, className: `${className} text-sky-400` });
  }
  if (conditionId >= 500 && conditionId < 600) {
    return React.createElement(CloudRain, { size, className: `${className} text-blue-500` });
  }
  if (conditionId >= 600 && conditionId < 700) {
    return React.createElement(Snowflake, { size, className: `${className} text-sky-300 animate-pulse` });
  }
  if (conditionId >= 700 && conditionId < 800) {
    return React.createElement(CloudFog, { size, className: `${className} text-slate-400` });
  }
  if (conditionId === 800) {
    return React.createElement(Sun, { size, className: `${className} text-amber-500 hover:rotate-90 transition-transform duration-500` });
  }
  if (conditionId > 800 && conditionId <= 804) {
    return React.createElement(Cloud, { size, className: `${className} text-slate-400` });
  }
  return React.createElement(HelpCircle, { size, className });
}

/**
 * Formats unix timestamp to short readable locale time string e.g. "06:14 AM"
 */
export function formatUnixTime(unixTime: number | undefined): string {
  if (!unixTime) return '--:--';
  const dateObj = new Date(unixTime * 1000);
  return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Capitalizes string nicely
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
