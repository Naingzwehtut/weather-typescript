export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  cityName: string;
  country: string;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  sunrise: number; // UTC timestamp
  sunset: number;  // UTC timestamp
  description: string;
  conditionId: number;
  icon: string;
  dateTimeStr: string;
}

export interface ForecastItem {
  date: string; // e.g. "2026-06-16"
  dayOfWeek: string; // e.g. "Tue"
  tempMax: number;
  tempMin: number;
  averageTemp: number;
  condition: string;
  conditionId: number;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface HourlyForecast {
  time: string; // e.g. "09:00"
  temp: number;
  condition: string;
  icon: string;
}

export interface WeatherDashboardState {
  currentWeather: CurrentWeather | null;
  forecast: ForecastItem[];
  hourlyForecast: HourlyForecast[];
  loading: boolean;
  error: string | null;
  favorites: string[];
  theme: 'light' | 'dark';
  apiKey: string;
}
