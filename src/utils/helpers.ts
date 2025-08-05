import { TEMPERATURE_UNITS, WEATHER_ICONS } from './constants';

export const convertTemperature = (
  temp: number,
  from: 'celsius' | 'fahrenheit',
  to: 'celsius' | 'fahrenheit'
): number => {
  if (from === to) return temp;
  
  if (from === TEMPERATURE_UNITS.CELSIUS && to === TEMPERATURE_UNITS.FAHRENHEIT) {
    return (temp * 9/5) + 32;
  }
  
  if (from === TEMPERATURE_UNITS.FAHRENHEIT && to === TEMPERATURE_UNITS.CELSIUS) {
    return (temp - 32) * 5/9;
  }
  
  return temp;
};

export const formatTemperature = (
  temp: number,
  unit: 'celsius' | 'fahrenheit',
  decimals: number = 0
): string => {
  const symbol = unit === TEMPERATURE_UNITS.CELSIUS ? '°C' : '°F';
  return `${temp.toFixed(decimals)}${symbol}`;
};

export const getWeatherIcon = (condition: string): string => {
  const key = condition.toLowerCase().replace(/\s+/g, '-') as keyof typeof WEATHER_ICONS;
  return WEATHER_ICONS[key] || WEATHER_ICONS['cloudy'];
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                     'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};