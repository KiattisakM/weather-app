import { create } from 'zustand';
import { WeatherData, Location, UserPreferences, WeatherAlert } from '@/types';
import { weatherService, storageService } from '@/services';

interface WeatherStore {
  // Current weather data
  currentWeather: WeatherData | null;
  currentLocation: Location | null;
  
  // User preferences
  userPreferences: UserPreferences;
  
  // Locations and favorites
  locations: Location[];
  favorites: Location[];
  
  // Weather alerts
  alerts: WeatherAlert[];
  
  // UI state
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  
  // Actions
  setCurrentLocation: (location: Location) => void;
  updateCurrentWeather: (weather: WeatherData) => void;
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void;
  addLocation: (location: Location) => void;
  removeLocation: (locationId: string) => void;
  toggleFavorite: (locationId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  fetchWeatherData: (location: Location) => Promise<void>;
  refreshData: () => Promise<void>;
  
  // Initialize store
  initialize: () => void;
}

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  // Initial state
  currentWeather: null,
  currentLocation: null,
  userPreferences: {
    temperatureUnit: 'celsius',
    notifications: {
      alerts: true,
      dailyForecast: false,
    },
    theme: 'dark',
  },
  locations: [],
  favorites: [],
  alerts: [],
  isLoading: false,
  error: null,
  lastUpdated: null,

  // Actions
  setCurrentLocation: (location: Location) => {
    set({ currentLocation: location });
    get().fetchWeatherData(location);
  },

  updateCurrentWeather: (weather: WeatherData) => {
    set({ 
      currentWeather: weather, 
      lastUpdated: new Date(),
      error: null 
    });
  },

  updateUserPreferences: (preferences: Partial<UserPreferences>) => {
    const newPreferences = { ...get().userPreferences, ...preferences };
    set({ userPreferences: newPreferences });
    storageService.saveUserPreferences(newPreferences);
  },

  addLocation: (location: Location) => {
    const locations = get().locations;
    const exists = locations.some(loc => 
      loc.name === location.name && loc.country === location.country
    );
    
    if (!exists) {
      const newLocations = [...locations, location];
      set({ locations: newLocations });
      storageService.saveLocations(newLocations);
    }
  },

  removeLocation: (locationId: string) => {
    const locations = get().locations.filter(loc => loc.id !== locationId);
    set({ 
      locations, 
      favorites: locations.filter(loc => loc.isFavorite) 
    });
    storageService.saveLocations(locations);
  },

  toggleFavorite: (locationId: string) => {
    const locations = get().locations.map(loc =>
      loc.id === locationId ? { ...loc, isFavorite: !loc.isFavorite } : loc
    );
    
    set({ 
      locations, 
      favorites: locations.filter(loc => loc.isFavorite) 
    });
    storageService.saveLocations(locations);
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  fetchWeatherData: async (location: Location) => {
    const { setLoading, setError, updateCurrentWeather } = get();
    
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await weatherService.getCurrentWeather(location);
      const alerts = await weatherService.getWeatherAlerts(location);
      
      updateCurrentWeather(weatherData);
      set({ alerts });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch weather data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  },

  refreshData: async () => {
    const { currentLocation, fetchWeatherData } = get();
    if (currentLocation) {
      await fetchWeatherData(currentLocation);
    }
  },

  initialize: () => {
    // Load data from localStorage
    const savedPreferences = storageService.getUserPreferences();
    const savedLocations = storageService.getLocations();
    
    set({
      userPreferences: savedPreferences,
      locations: savedLocations,
      favorites: savedLocations.filter(loc => loc.isFavorite),
    });
  },
}));