import { useState, useEffect, useCallback } from 'react';
import { HourlyForecast, DailyForecast, Location } from '@/types';

interface UseForecastResult {
  hourlyForecast: HourlyForecast[];
  dailyForecast: DailyForecast[];
  isLoading: boolean;
  error: string | null;
  refreshForecast: () => Promise<void>;
  lastUpdated: Date | null;
}

// Mock forecast data generator
const generateHourlyForecast = (location: Location): HourlyForecast[] => {
  const baseTemp = 20 + Math.random() * 10; // Base temperature between 20-30°C
  const now = Date.now();
  
  return Array.from({ length: 24 }, (_, i) => {
    const timestamp = Math.floor((now + i * 3600 * 1000) / 1000);
    const hour = new Date(timestamp * 1000).getHours();
    
    // Temperature variation throughout the day
    const tempVariation = Math.sin((hour - 6) * Math.PI / 12) * 8;
    const temperature = Math.round(baseTemp + tempVariation + (Math.random() - 0.5) * 4);
    
    // Weather conditions based on time and randomness
    const conditions = ['Clear', 'Partly Cloudy', 'Cloudy', 'Light Rain'];
    const icons = ['clear-day', 'partly-cloudy-day', 'cloudy', 'rain'];
    const conditionIndex = Math.floor(Math.random() * conditions.length);
    
    return {
      timestamp,
      temperature,
      condition: {
        main: conditions[conditionIndex],
        description: conditions[conditionIndex].toLowerCase(),
        icon: icons[conditionIndex],
      },
      precipitation: Math.max(0, (Math.random() - 0.7) * 100),
      windSpeed: 5 + Math.random() * 15,
      humidity: 40 + Math.random() * 40,
    };
  });
};

const generateDailyForecast = (location: Location): DailyForecast[] => {
  const baseTemp = 20 + Math.random() * 10; // Base temperature between 20-30°C
  const today = new Date();
  
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    // Temperature variation throughout the week
    const tempVariation = Math.sin(i * Math.PI / 7) * 5;
    const minTemp = Math.round(baseTemp + tempVariation - 5 + (Math.random() - 0.5) * 3);
    const maxTemp = Math.round(baseTemp + tempVariation + 5 + (Math.random() - 0.5) * 3);
    
    // Weather conditions
    const conditions = ['Clear', 'Partly Cloudy', 'Cloudy', 'Rain', 'Thunderstorm'];
    const icons = ['clear-day', 'partly-cloudy-day', 'cloudy', 'rain', 'thunderstorm'];
    const conditionIndex = Math.floor(Math.random() * conditions.length);
    
    return {
      date: date.toISOString().split('T')[0],
      temperature: {
        min: minTemp,
        max: maxTemp,
      },
      condition: {
        main: conditions[conditionIndex],
        description: conditions[conditionIndex].toLowerCase(),
        icon: icons[conditionIndex],
      },
      precipitation: Math.max(0, (Math.random() - 0.5) * 80),
      humidity: 40 + Math.random() * 40,
      windSpeed: 5 + Math.random() * 15,
      uvIndex: 1 + Math.random() * 10,
    };
  });
};

export const useForecast = (location?: Location): UseForecastResult => {
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [dailyForecast, setDailyForecast] = useState<DailyForecast[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchForecast = useCallback(async () => {
    if (!location) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // In a real app, this would be API calls to weather services
      const hourly = generateHourlyForecast(location);
      const daily = generateDailyForecast(location);
      
      setHourlyForecast(hourly);
      setDailyForecast(daily);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch forecast data');
    } finally {
      setIsLoading(false);
    }
  }, [location]);

  const refreshForecast = useCallback(async () => {
    await fetchForecast();
  }, [fetchForecast]);

  useEffect(() => {
    if (location) {
      fetchForecast();
    }
  }, [fetchForecast, location]);

  return {
    hourlyForecast,
    dailyForecast,
    isLoading,
    error,
    refreshForecast,
    lastUpdated,
  };
};