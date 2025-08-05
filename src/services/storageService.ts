import { Location, UserPreferences } from '@/types';

// Local storage keys
const STORAGE_KEYS = {
  LOCATIONS: 'weatherapp_locations',
  USER_PREFERENCES: 'weatherapp_preferences',
  FAVORITES: 'weatherapp_favorites',
  RECENT_SEARCHES: 'weatherapp_recent_searches',
} as const;

class StorageService {
  // Generic storage methods
  private setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to localStorage (${key}):`, error);
    }
  }

  private getItem<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage (${key}):`, error);
      return defaultValue;
    }
  }

  private removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error);
    }
  }

  // Location management
  saveLocations(locations: Location[]): void {
    this.setItem(STORAGE_KEYS.LOCATIONS, locations);
  }

  getLocations(): Location[] {
    return this.getItem<Location[]>(STORAGE_KEYS.LOCATIONS, []);
  }

  addLocation(location: Location): void {
    const locations = this.getLocations();
    const exists = locations.some(loc => 
      loc.name === location.name && loc.country === location.country
    );
    
    if (!exists) {
      locations.push(location);
      this.saveLocations(locations);
    }
  }

  removeLocation(locationId: string): void {
    const locations = this.getLocations();
    const filtered = locations.filter(loc => loc.id !== locationId);
    this.saveLocations(filtered);
  }

  // Favorites management
  getFavorites(): Location[] {
    const locations = this.getLocations();
    return locations.filter(loc => loc.isFavorite);
  }

  toggleFavorite(locationId: string): void {
    const locations = this.getLocations();
    const updated = locations.map(loc => 
      loc.id === locationId ? { ...loc, isFavorite: !loc.isFavorite } : loc
    );
    this.saveLocations(updated);
  }

  // User preferences
  saveUserPreferences(preferences: UserPreferences): void {
    this.setItem(STORAGE_KEYS.USER_PREFERENCES, preferences);
  }

  getUserPreferences(): UserPreferences {
    return this.getItem<UserPreferences>(STORAGE_KEYS.USER_PREFERENCES, {
      temperatureUnit: 'celsius',
      notifications: {
        alerts: true,
        dailyForecast: false,
      },
      theme: 'dark',
    });
  }

  // Recent searches
  saveRecentSearch(location: Location): void {
    const recentSearches = this.getRecentSearches();
    
    // Remove if exists to avoid duplicates
    const filtered = recentSearches.filter(search => 
      !(search.name === location.name && search.country === location.country)
    );
    
    // Add to beginning and limit to 10 items
    const updated = [location, ...filtered].slice(0, 10);
    this.setItem(STORAGE_KEYS.RECENT_SEARCHES, updated);
  }

  getRecentSearches(): Location[] {
    return this.getItem<Location[]>(STORAGE_KEYS.RECENT_SEARCHES, []);
  }

  clearRecentSearches(): void {
    this.removeItem(STORAGE_KEYS.RECENT_SEARCHES);
  }

  // Clear all data
  clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      this.removeItem(key);
    });
  }

  // Export data
  exportData(): string {
    const data = {
      locations: this.getLocations(),
      preferences: this.getUserPreferences(),
      recentSearches: this.getRecentSearches(),
      exportDate: new Date().toISOString(),
    };
    
    return JSON.stringify(data, null, 2);
  }

  // Import data
  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.locations) {
        this.saveLocations(data.locations);
      }
      
      if (data.preferences) {
        this.saveUserPreferences(data.preferences);
      }
      
      if (data.recentSearches) {
        this.setItem(STORAGE_KEYS.RECENT_SEARCHES, data.recentSearches);
      }
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }

  // Check if storage is available
  isStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  // Get storage usage info
  getStorageInfo(): { used: number; total: number; percentage: number } {
    if (!this.isStorageAvailable()) {
      return { used: 0, total: 0, percentage: 0 };
    }

    let used = 0;
    const total = 5 * 1024 * 1024; // 5MB typical localStorage limit

    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length + key.length;
      }
    }

    return {
      used,
      total,
      percentage: (used / total) * 100,
    };
  }
}

export const storageService = new StorageService();