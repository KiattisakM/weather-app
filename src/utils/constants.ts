export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  LOCATION: '/location',
  SETTINGS: '/settings',
  FAVORITES: '/favorites',
} as const;

export const WEATHER_ICONS = {
  'clear-day': '☀️',
  'clear-night': '🌙',
  'partly-cloudy-day': '⛅',
  'partly-cloudy-night': '☁️',
  'cloudy': '☁️',
  'rain': '🌧️',
  'snow': '❄️',
  'thunderstorm': '⛈️',
  'wind': '💨',
  'fog': '🌫️',
} as const;

export const TEMPERATURE_UNITS = {
  CELSIUS: 'celsius',
  FAHRENHEIT: 'fahrenheit',
} as const;

export const REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes

export const DEFAULT_LOCATIONS = [
  { name: 'New York', country: 'US', lat: 40.7128, lon: -74.0060 },
  { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
] as const;