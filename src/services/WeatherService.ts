import { CurrentWeather, ForecastItem, HourlyForecast } from '../types';

/**
 * Service to retrieve weather information.
 */
export const WeatherService = {
  /**
   * Fetches weather information for a specific city.
   * If apiKey is empty, it uses the high-fidelity weather simulator instead of throwing errors.
   */
  async getWeatherData(city: string, apiKey?: string): Promise<{
    current: CurrentWeather;
    forecast: ForecastItem[];
    hourly: HourlyForecast[];
    isDemo: boolean;
  }> {
    if (!city || city.trim() === '') {
      throw new Error('City name cannot be empty');
    }

    const trimmedCity = city.trim();

    // Use live API if key is present
    if (apiKey && apiKey.trim() !== '') {
      try {
        return await this.fetchLiveWeather(trimmedCity, apiKey);
      } catch (err: any) {
        console.error('Failed to fetch from live API, falling back to simulator', err);
        throw new Error(err.message || 'Failed to fetch weather data. Please check your API key and city name.');
      }
    }

    // High fidelity simulator
    return this.generateSimulatedWeather(trimmedCity);
  },

  /**
   * Fetches data from standard OpenWeatherMap APIs.
   */
  async fetchLiveWeather(city: string, apiKey: string): Promise<{
    current: CurrentWeather;
    forecast: ForecastItem[];
    hourly: HourlyForecast[];
    isDemo: boolean;
  }> {
    // 1. Fetch current weather
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const currentRes = await fetch(currentUrl);

    if (!currentRes.ok) {
      if (currentRes.status === 401) {
        throw new Error('Invalid OpenWeatherMap API Key. Please verify your settings.');
      }
      if (currentRes.status === 404) {
        throw new Error(`City "${city}" not found. Please check spelling.`);
      }
      throw new Error(`Weather service returned error ${currentRes.status}`);
    }

    const currentData = await currentRes.json();

    // 2. Fetch 5-day forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const forecastRes = await fetch(forecastUrl);
    if (!forecastRes.ok) {
        throw new Error(`Could not load forecast details.`);
    }
    const forecastData = await forecastRes.json();

    // Parse current weather
    const current: CurrentWeather = {
      cityName: currentData.name,
      country: currentData.sys.country,
      temp: Math.round(currentData.main.temp),
      feelsLike: Math.round(currentData.main.feels_like),
      tempMin: Math.round(currentData.main.temp_min),
      tempMax: Math.round(currentData.main.temp_max),
      humidity: currentData.main.humidity,
      windSpeed: Math.round(currentData.wind.speed * 3.6), // m/s to km/h
      pressure: currentData.main.pressure,
      visibility: Math.round(currentData.visibility / 1000), // m to km
      sunrise: currentData.sys.sunrise,
      sunset: currentData.sys.sunset,
      description: currentData.weather[0]?.description || 'clear sky',
      conditionId: currentData.weather[0]?.id || 800,
      icon: currentData.weather[0]?.icon || '01d',
      dateTimeStr: new Date(currentData.dt * 1000).toLocaleString()
    };

    // Group forecast items by daily summary
    // OpenWeatherMap forecast provides 40 items (every 3 hours for 5 days)
    const dailyMap: { [key: string]: typeof forecastData.list } = {};
    const hoverData: HourlyForecast[] = [];

    // Take the first 8 intervals for hourly chart (24 hours)
    forecastData.list.slice(0, 8).forEach((item: any) => {
      const dateObj = new Date(item.dt * 1000);
      const timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      hoverData.push({
        time: timeStr,
        temp: Math.round(item.main.temp),
        condition: item.weather[0]?.main || 'Clear',
        icon: item.weather[0]?.icon || '01d'
      });
    });

    // Group full list by day
    forecastData.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toISOString().split('T')[0];
      if (!dailyMap[dateKey]) {
        dailyMap[dateKey] = [];
      }
      dailyMap[dateKey].push(item);
    });

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const forecast: ForecastItem[] = Object.keys(dailyMap).slice(0, 5).map(dateKey => {
      const items = dailyMap[dateKey];
      const maxT = Math.max(...items.map((i: any) => i.main.temp_max));
      const minT = Math.min(...items.map((i: any) => i.main.temp_min));
      const avgT = items.reduce((sum: number, i: any) => sum + i.main.temp, 0) / items.length;
      const avgHum = items.reduce((sum: number, i: any) => sum + i.main.humidity, 0) / items.length;
      const avgWind = items.reduce((sum: number, i: any) => sum + i.wind.speed, 0) / items.length;

      // Select matching weather for midday if possible
      const midDayItem = items[Math.floor(items.length / 2)] || items[0];

      const dateObj = new Date(dateKey + 'T12:00:00');

      return {
        date: dateKey,
        dayOfWeek: daysOfWeek[dateObj.getDay()] || 'Day',
        tempMax: Math.round(maxT),
        tempMin: Math.round(minT),
        averageTemp: Math.round(avgT),
        condition: midDayItem.weather[0]?.main || 'Clear',
        conditionId: midDayItem.weather[0]?.id || 800,
        icon: midDayItem.weather[0]?.icon || '01d',
        humidity: Math.round(avgHum),
        windSpeed: Math.round(avgWind * 3.6)
      };
    });

    return {
      current,
      forecast,
      hourly: hoverData,
      isDemo: false
    };
  },

  /**
   * Generates extremely realistic weather simulation based on city name.
   * Leverages deterministic hashing of city names to produce beautiful datasets.
   */
  generateSimulatedWeather(city: string): {
    current: CurrentWeather;
    forecast: ForecastItem[];
    hourly: HourlyForecast[];
    isDemo: boolean;
  } {
    // Basic hash of string for styling seed
    let hash = 0;
    for (let i = 0; i < city.length; i++) {
        hash = city.charCodeAt(i) + ((hash << 5) - hash);
    }
    const seed = Math.abs(hash);

    // Categories: Warm & Sunny, Rainy & Cold, Windy, Snowy, Tropical
    let baseTemp = 15 + (seed % 18); // range 15 to 33
    let weatherType = 'Clear';
    let icon = '01d';
    let conditionId = 800;
    let description = 'clear sky';
    let humidity = 40 + (seed % 45); // 40 to 85%
    let windSpeed = 5 + (seed % 28); // 5 to 33 km/h
    let pressure = 1008 + (seed % 15); // 1008 to 1023 hPa

    const typeSeed = seed % 5;
    if (typeSeed === 1) {
      weatherType = 'Rain';
      description = 'moderate rain';
      icon = '10d';
      conditionId = 501;
      baseTemp = 8 + (seed % 8); // 8 to 15
      humidity = 80 + (seed % 15);
      windSpeed = 15 + (seed % 20);
    } else if (typeSeed === 2) {
      weatherType = 'Clouds';
      description = 'broken clouds';
      icon = '04d';
      conditionId = 803;
      baseTemp = 12 + (seed % 10); // 12 to 21
      humidity = 60 + (seed % 20);
    } else if (typeSeed === 3) {
      weatherType = 'Snow';
      description = 'light snow';
      icon = '13d';
      conditionId = 600;
      baseTemp = -5 + (seed % 7); // -5 to 1
      humidity = 70 + (seed % 25);
      windSpeed = 8 + (seed % 12);
    } else if (typeSeed === 4) {
      weatherType = 'Thunderstorm';
      description = 'scattered thunderstorm';
      icon = '11d';
      conditionId = 201;
      baseTemp = 24 + (seed % 8); // 24 to 31
      humidity = 75 + (seed % 20);
      windSpeed = 20 + (seed % 25);
    }

    const current: CurrentWeather = {
      cityName: city.charAt(0).toUpperCase() + city.slice(1),
      country: seed % 2 === 0 ? 'US' : seed % 3 === 0 ? 'GB' : seed % 5 === 0 ? 'JP' : 'AU',
      temp: baseTemp,
      feelsLike: baseTemp + (humidity > 70 ? 2 : -1),
      tempMin: baseTemp - 3,
      tempMax: baseTemp + 4,
      humidity,
      windSpeed,
      pressure,
      visibility: baseTemp < 0 ? 4 : 10,
      sunrise: Math.floor(Date.now() / 1000) - 20000,
      sunset: Math.floor(Date.now() / 1000) + 20000,
      description,
      conditionId,
      icon,
      dateTimeStr: new Date().toLocaleString()
    };

    // Hours list
    const hourly: HourlyForecast[] = [];
    const nowHour = new Date().getHours();
    for (let r = 0; r < 8; r++) {
      const h = (nowHour + r * 3) % 24;
      const timeStr = `${h.toString().padStart(2, '0')}:00`;
      
      // temperature variance throughout day
      const hourFactor = Math.sin(((h - 6) / 24) * Math.PI * 2); // dip at 6am, peak at 6pm
      const tempVar = Math.round(baseTemp + hourFactor * 5);

      hourly.push({
        time: timeStr,
        temp: tempVar,
        condition: weatherType,
        icon
      });
    }

    // 5-Day Forecast
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const forecast: ForecastItem[] = [];
    const today = new Date();

    for (let d = 1; d <= 5; d++) {
      const futureDate = new Date();
      futureDate.setDate(today.getDate() + d);
      
      const dayFactor = Math.sin((d * Math.PI) / 3);
      const minVal = Math.round(baseTemp - 3 + dayFactor * 2);
      const maxVal = Math.round(baseTemp + 4 + dayFactor * 3);
      const avgT = Math.round((minVal + maxVal) / 2);

      // Mutate conditions slightly per day
      let dayType = weatherType;
      let dayIcon = icon;
      let dayConditionId = conditionId;
      
      if ((seed + d) % 4 === 0) {
        dayType = 'Clouds';
        dayIcon = '03d';
        dayConditionId = 802;
      } else if ((seed + d) % 5 === 0) {
        dayType = 'Clear';
        dayIcon = '01d';
        dayConditionId = 800;
      } else if ((seed + d) % 7 === 0) {
        dayType = 'Rain';
        dayIcon = '09d';
        dayConditionId = 500;
      }

      forecast.push({
        date: futureDate.toISOString().split('T')[0],
        dayOfWeek: daysOfWeek[futureDate.getDay()] || 'Day',
        tempMax: maxVal,
        tempMin: minVal,
        averageTemp: avgT,
        condition: dayType,
        conditionId: dayConditionId,
        icon: dayIcon,
        humidity: Math.max(20, Math.min(100, Math.round(humidity + dayFactor * 10))),
        windSpeed: Math.max(2, Math.round(windSpeed + dayFactor * 5))
      });
    }

    return {
      current,
      forecast,
      hourly,
      isDemo: true
    };
  }
};
