import { useState, useEffect, useCallback } from 'react';
import { WeatherData, Location } from '@/types';
import { REFRESH_INTERVAL } from '@/utils/constants';

// Mock weather data
const mockWeatherData: WeatherData = {
  id: '1',
  location: {
    name: 'New York',
    country: 'US',
    coordinates: { lat: 40.7128, lon: -74.0060 },
    timezone: 'America/New_York',
  },
  current: {
    temperature: {
      current: 72,
      feelsLike: 75,
      min: 65,
      max: 78,
    },
    condition: {
      main: 'Clear',
      description: 'Clear sky',
      icon: 'clear-day',
    },
    humidity: 68,
    pressure: 1013,
    windSpeed: 12,
    windDirection: 45,
    uvIndex: 5,
    visibility: 10,
    timestamp: Date.now() / 1000,
  },
  hourly: Array.from({ length: 24 }, (_, i) => ({
    timestamp: Date.now() / 1000 + i * 3600,
    temperature: 72 + Math.sin(i / 4) * 6,
    condition: {
      main: i < 6 || i > 18 ? 'Clear' : 'Partly Cloudy',
      description: i < 6 || i > 18 ? 'Clear sky' : 'Partly cloudy',
      icon: i < 6 || i > 18 ? 'clear-day' : 'partly-cloudy-day',
    },
    precipitation: Math.max(0, Math.sin(i / 8) * 20),
    windSpeed: 8 + Math.random() * 8,
    humidity: 60 + Math.random() * 20,
  })),
  daily: Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    temperature: {
      min: 65 + Math.random() * 5,
      max: 78 + Math.random() * 5,
    },
    condition: {
      main: ['Clear', 'Partly Cloudy', 'Cloudy', 'Rain'][Math.floor(Math.random() * 4)],
      description: 'Weather condition',
      icon: 'clear-day',
    },
    precipitation: Math.random() * 50,
    humidity: 60 + Math.random() * 20,
    windSpeed: 8 + Math.random() * 8,
    uvIndex: 3 + Math.random() * 5,
  })),
};

interface UseWeatherDataResult {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  lastUpdated: Date | null;
}

export const useWeatherData = (location?: Location): UseWeatherDataResult => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchWeatherData = useCallback(async () => {
    if (!location) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would be an API call
      const data = {
        ...mockWeatherData,
        location: {
          ...location,
          timezone: location.timezone || 'UTC',
        },
      };
      
      setWeatherData(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setIsLoading(false);
    }
  }, [location]);

  const refreshData = useCallback(async () => {
    await fetchWeatherData();
  }, [fetchWeatherData]);

  useEffect(() => {
    if (location) {
      fetchWeatherData();
    }
  }, [fetchWeatherData, location]);

  // Auto-refresh data
  useEffect(() => {
    if (!location) return;
    
    const interval = setInterval(() => {
      fetchWeatherData();
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [fetchWeatherData, location]);

  return {
    weatherData,
    isLoading,
    error,
    refreshData,
    lastUpdated,
  };
};