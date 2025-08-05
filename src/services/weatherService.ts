import { WeatherData, Location, HourlyForecast, DailyForecast, WeatherAlert } from '@/types';

// Mock weather API service
class WeatherService {
  private baseDelay = 500; // Base delay for API simulation

  private async simulateApiCall<T>(data: T, delay?: number): Promise<T> {
    await new Promise(resolve => setTimeout(resolve, delay || this.baseDelay));
    return data;
  }

  async getCurrentWeather(location: Location): Promise<WeatherData> {
    const mockData: WeatherData = {
      id: location.id,
      location,
      current: {
        temperature: {
          current: 22 + Math.random() * 15,
          feelsLike: 25 + Math.random() * 10,
          min: 18 + Math.random() * 5,
          max: 28 + Math.random() * 8,
        },
        condition: {
          main: ['Clear', 'Partly Cloudy', 'Cloudy', 'Rain'][Math.floor(Math.random() * 4)],
          description: 'Current weather condition',
          icon: 'clear-day',
        },
        humidity: 40 + Math.random() * 40,
        pressure: 1000 + Math.random() * 50,
        windSpeed: 5 + Math.random() * 20,
        windDirection: Math.random() * 360,
        uvIndex: Math.random() * 11,
        visibility: 8 + Math.random() * 7,
        timestamp: Date.now() / 1000,
      },
      hourly: this.generateHourlyForecast(),
      daily: this.generateDailyForecast(),
    };

    return this.simulateApiCall(mockData, 800);
  }

  async getHourlyForecast(location: Location): Promise<HourlyForecast[]> {
    const forecast = this.generateHourlyForecast();
    return this.simulateApiCall(forecast, 600);
  }

  async getDailyForecast(location: Location): Promise<DailyForecast[]> {
    const forecast = this.generateDailyForecast();
    return this.simulateApiCall(forecast, 600);
  }

  async searchLocations(query: string): Promise<Location[]> {
    const mockLocations: Location[] = [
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
        name: 'London',
        country: 'United Kingdom',
        coordinates: { lat: 51.5074, lon: -0.1278 },
        timezone: 'Europe/London',
        isFavorite: false,
      },
      {
        id: 'search-3',
        name: 'Tokyo',
        country: 'Japan',
        coordinates: { lat: 35.6762, lon: 139.6503 },
        timezone: 'Asia/Tokyo',
        isFavorite: false,
      },
      {
        id: 'search-4',
        name: 'Sydney',
        country: 'Australia',
        coordinates: { lat: -33.8688, lon: 151.2093 },
        timezone: 'Australia/Sydney',
        isFavorite: false,
      },
      {
        id: 'search-5',
        name: 'New York',
        country: 'United States',
        coordinates: { lat: 40.7128, lon: -74.0060 },
        timezone: 'America/New_York',
        isFavorite: false,
      },
    ];

    const filtered = mockLocations.filter(location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.country.toLowerCase().includes(query.toLowerCase())
    );

    return this.simulateApiCall(filtered);
  }

  async reverseGeocode(lat: number, lon: number): Promise<Location> {
    // Mock reverse geocoding
    const mockLocation: Location = {
      id: 'current-location',
      name: 'Current Location',
      country: 'Unknown',
      coordinates: { lat, lon },
      timezone: 'UTC',
      isFavorite: false,
    };

    return this.simulateApiCall(mockLocation);
  }

  async getWeatherAlerts(location: Location): Promise<WeatherAlert[]> {
    // Mock weather alerts
    const alerts: WeatherAlert[] = [];
    
    // Randomly generate alerts
    if (Math.random() > 0.7) {
      alerts.push({
        id: 'alert-1',
        type: 'warning',
        title: 'Severe Thunderstorm Warning',
        description: 'Severe thunderstorms with damaging winds and large hail are possible in your area.',
        severity: 'severe',
        startTime: Date.now() / 1000,
        endTime: (Date.now() + 6 * 60 * 60 * 1000) / 1000, // 6 hours from now
        location: `${location.name}, ${location.country}`,
      });
    }

    return this.simulateApiCall(alerts);
  }

  private generateHourlyForecast(): HourlyForecast[] {
    const baseTemp = 20 + Math.random() * 10;
    const now = Date.now();
    
    return Array.from({ length: 24 }, (_, i) => {
      const timestamp = Math.floor((now + i * 3600 * 1000) / 1000);
      const hour = new Date(timestamp * 1000).getHours();
      
      // Temperature variation throughout the day
      const tempVariation = Math.sin((hour - 6) * Math.PI / 12) * 8;
      const temperature = Math.round(baseTemp + tempVariation + (Math.random() - 0.5) * 4);
      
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
  }

  private generateDailyForecast(): DailyForecast[] {
    const baseTemp = 20 + Math.random() * 10;
    const today = new Date();
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const tempVariation = Math.sin(i * Math.PI / 7) * 5;
      const minTemp = Math.round(baseTemp + tempVariation - 5 + (Math.random() - 0.5) * 3);
      const maxTemp = Math.round(baseTemp + tempVariation + 5 + (Math.random() - 0.5) * 3);
      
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
  }
}

export const weatherService = new WeatherService();