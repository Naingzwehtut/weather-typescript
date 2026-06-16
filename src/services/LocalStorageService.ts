/**
 * LocalStorageService wraps standard browser localStorage.
 */
export const LocalStorageService = {
  getTheme(): 'light' | 'dark' {
    try {
      const saved = localStorage.getItem('weather_dashboard_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  },

  saveTheme(theme: 'light' | 'dark'): void {
    try {
      localStorage.setItem('weather_dashboard_theme', theme);
    } catch (e) {
      console.error('Failed to save theme to localStorage', e);
    }
  },

  getFavorites(): string[] {
    try {
      const saved = localStorage.getItem('weather_dashboard_favorites');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    // Default favorites
    return ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];
  },

  saveFavorites(favorites: string[]): void {
    try {
      localStorage.setItem('weather_dashboard_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  },

  getApiKey(): string {
    try {
      return localStorage.getItem('weather_dashboard_api_key') || '';
    } catch {
      return '';
    }
  },

  saveApiKey(key: string): void {
    try {
      localStorage.setItem('weather_dashboard_api_key', key);
    } catch (e) {
      console.error('Failed to save API Key to localStorage', e);
    }
  }
};
