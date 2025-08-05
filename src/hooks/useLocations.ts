import { useState, useEffect, useCallback } from 'react';
import { Location } from '@/types';
import { DEFAULT_LOCATIONS } from '@/utils/constants';

const STORAGE_KEY = 'weatherapp_locations';

// Convert default locations to Location type
const defaultLocations: Location[] = DEFAULT_LOCATIONS.map((loc, index) => ({
  id: `default-${index}`,
  name: loc.name,
  country: loc.country,
  coordinates: {
    lat: loc.lat,
    lon: loc.lon,
  },
  timezone: 'UTC',
  isFavorite: false,
}));

interface UseLocationsResult {
  locations: Location[];
  favorites: Location[];
  addLocation: (location: Omit<Location, 'id' | 'isFavorite'>) => void;
  removeLocation: (id: string) => void;
  toggleFavorite: (id: string) => void;
  searchLocations: (query: string) => Promise<Location[]>;
  isLoading: boolean;
}

export const useLocations = (): UseLocationsResult => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load locations from localStorage on mount
  useEffect(() => {
    const storedLocations = localStorage.getItem(STORAGE_KEY);
    if (storedLocations) {
      try {
        const parsed = JSON.parse(storedLocations);
        setLocations(parsed);
      } catch (error) {
        console.error('Error parsing stored locations:', error);
        setLocations(defaultLocations);
      }
    } else {
      setLocations(defaultLocations);
    }
  }, []);

  // Save locations to localStorage whenever locations change
  useEffect(() => {
    if (locations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    }
  }, [locations]);

  const addLocation = useCallback((newLocation: Omit<Location, 'id' | 'isFavorite'>) => {
    const id = `location-${Date.now()}`;
    const location: Location = {
      ...newLocation,
      id,
      isFavorite: false,
    };
    
    setLocations(prev => {
      // Check if location already exists
      const exists = prev.some(loc => 
        loc.name.toLowerCase() === location.name.toLowerCase() &&
        loc.country.toLowerCase() === location.country.toLowerCase()
      );
      
      if (exists) {
        return prev;
      }
      
      return [...prev, location];
    });
  }, []);

  const removeLocation = useCallback((id: string) => {
    setLocations(prev => prev.filter(loc => loc.id !== id));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setLocations(prev => 
      prev.map(loc => 
        loc.id === id ? { ...loc, isFavorite: !loc.isFavorite } : loc
      )
    );
  }, []);

  const searchLocations = useCallback(async (query: string): Promise<Location[]> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In a real app, this would be an API call to a geocoding service
      const mockResults: Location[] = [
        {
          id: 'search-1',
          name: 'Paris',
          country: 'France',
          coordinates: { lat: 48.8566, lon: 2.3522 },
          timezone: 'Europe/Paris',
          isFavorite: false,
        },
        {
          id: 'search-2',
          name: 'Berlin',
          country: 'Germany',
          coordinates: { lat: 52.5200, lon: 13.4050 },
          timezone: 'Europe/Berlin',
          isFavorite: false,
        },
        {
          id: 'search-3',
          name: 'Madrid',
          country: 'Spain',
          coordinates: { lat: 40.4168, lon: -3.7038 },
          timezone: 'Europe/Madrid',
          isFavorite: false,
        },
      ];

      const filtered = mockResults.filter(location =>
        location.name.toLowerCase().includes(query.toLowerCase()) ||
        location.country.toLowerCase().includes(query.toLowerCase())
      );

      return filtered;
    } catch (error) {
      console.error('Error searching locations:', error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const favorites = locations.filter(loc => loc.isFavorite);

  return {
    locations,
    favorites,
    addLocation,
    removeLocation,
    toggleFavorite,
    searchLocations,
    isLoading,
  };
};