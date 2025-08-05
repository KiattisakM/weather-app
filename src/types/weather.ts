export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

export interface Temperature {
  current: number;
  feelsLike: number;
  min: number;
  max: number;
}

export interface WeatherData {
  id: string;
  location: {
    name: string;
    country: string;
    coordinates: {
      lat: number;
      lon: number;
    };
    timezone: string;
  };
  current: {
    temperature: Temperature;
    condition: WeatherCondition;
    humidity: number;
    pressure: number;
    windSpeed: number;
    windDirection: number;
    uvIndex: number;
    visibility: number;
    timestamp: number;
  };
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export interface HourlyForecast {
  timestamp: number;
  temperature: number;
  condition: WeatherCondition;
  precipitation: number;
  windSpeed: number;
  humidity: number;
}

export interface DailyForecast {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  condition: WeatherCondition;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
}

export interface Location {
  id: string;
  name: string;
  country: string;
  coordinates: {
    lat: number;
    lon: number;
  };
  timezone: string;
  isFavorite: boolean;
}

export interface UserPreferences {
  temperatureUnit: 'celsius' | 'fahrenheit';
  defaultLocation?: Location;
  notifications: {
    alerts: boolean;
    dailyForecast: boolean;
  };
  theme: 'light' | 'dark';
}

export interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  severity: 'minor' | 'moderate' | 'severe' | 'extreme';
  startTime: number;
  endTime: number;
  location: string;
}