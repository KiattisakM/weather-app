import { useState, useEffect, useCallback } from 'react';
import { Location } from '@/types';

interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}

interface UseGeolocationResult {
  location: Location | null;
  coordinates: GeolocationCoordinates | null;
  isLoading: boolean;
  error: string | null;
  requestPermission: () => Promise<void>;
  getCurrentLocation: () => Promise<void>;
  permissionStatus: 'granted' | 'denied' | 'prompt' | 'unknown';
}

export const useGeolocation = (): UseGeolocationResult => {
  const [location, setLocation] = useState<Location | null>(null);
  const [coordinates, setCoordinates] = useState<GeolocationCoordinates | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | 'prompt' | 'unknown'>('unknown');

  // Check permission status on mount
  useEffect(() => {
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' })
        .then(permission => {
          setPermissionStatus(permission.state as any);
          
          // Listen for permission changes
          permission.addEventListener('change', () => {
            setPermissionStatus(permission.state as any);
          });
        })
        .catch(() => {
          setPermissionStatus('unknown');
        });
    }
  }, []);

  const reverseGeocode = useCallback(async (lat: number, lon: number): Promise<Location> => {
    // In a real app, this would be an API call to a reverse geocoding service
    // For now, we'll use a mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock reverse geocoding result
    return {
      id: 'current-location',
      name: 'New York',
      country: 'United States',
      coordinates: { lat, lon },
      timezone: 'America/New_York',
      isFavorite: false,
    };
  }, []);

  const getCurrentLocation = useCallback(async (): Promise<void> => {
    if (!('geolocation' in navigator)) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000, // 5 minutes
          }
        );
      });

      const coords: GeolocationCoordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };

      setCoordinates(coords);

      // Get location name from coordinates
      const locationData = await reverseGeocode(coords.latitude, coords.longitude);
      setLocation(locationData);
      
    } catch (err) {
      let errorMessage = 'Failed to get location';
      
      if (err instanceof GeolocationPositionError) {
        switch (err.code) {
          case GeolocationPositionError.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            setPermissionStatus('denied');
            break;
          case GeolocationPositionError.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case GeolocationPositionError.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [reverseGeocode]);

  const requestPermission = useCallback(async (): Promise<void> => {
    if (!('geolocation' in navigator)) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    try {
      await getCurrentLocation();
      setPermissionStatus('granted');
    } catch (err) {
      setPermissionStatus('denied');
      throw err;
    }
  }, [getCurrentLocation]);

  // Auto-get location if permission is already granted
  useEffect(() => {
    if (permissionStatus === 'granted' && !location && !isLoading) {
      getCurrentLocation();
    }
  }, [permissionStatus, location, isLoading, getCurrentLocation]);

  return {
    location,
    coordinates,
    isLoading,
    error,
    requestPermission,
    getCurrentLocation,
    permissionStatus,
  };
};