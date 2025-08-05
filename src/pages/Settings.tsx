import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';

export const Settings: React.FC = () => {
  const [temperatureUnit, setTemperatureUnit] = useState<'celsius' | 'fahrenheit'>('fahrenheit');
  const [notifications, setNotifications] = useState({
    alerts: true,
    dailyForecast: false,
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <section className="text-center">
        <h1 className="text-white text-5xl font-extrabold mb-4">Settings</h1>
        <p className="text-gray-300 text-lg">Customize your weather app experience</p>
      </section>

      {/* Temperature Unit */}
      <section>
        <Card className="p-6">
          <h2 className="text-white text-xl font-semibold mb-4">Temperature Unit</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => setTemperatureUnit('celsius')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                temperatureUnit === 'celsius'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Celsius (°C)
            </button>
            <button
              onClick={() => setTemperatureUnit('fahrenheit')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                temperatureUnit === 'fahrenheit'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Fahrenheit (°F)
            </button>
          </div>
        </Card>
      </section>

      {/* Notifications */}
      <section>
        <Card className="p-6">
          <h2 className="text-white text-xl font-semibold mb-4">Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Weather Alerts</div>
                <div className="text-zinc-400 text-sm">Get notified about severe weather conditions</div>
              </div>
              <button
                onClick={() => handleNotificationChange('alerts')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.alerts ? 'bg-blue-600' : 'bg-zinc-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.alerts ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Daily Forecast</div>
                <div className="text-zinc-400 text-sm">Receive daily weather summary notifications</div>
              </div>
              <button
                onClick={() => handleNotificationChange('dailyForecast')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.dailyForecast ? 'bg-blue-600' : 'bg-zinc-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.dailyForecast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </Card>
      </section>

      {/* Default Location */}
      <section>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-xl font-semibold">Default Location</h2>
            <Button variant="secondary" size="sm">Change</Button>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-2xl">📍</div>
            <div>
              <div className="text-white font-medium">New York, NY</div>
              <div className="text-zinc-400 text-sm">United States</div>
            </div>
          </div>
        </Card>
      </section>

      {/* Location Permission */}
      <section>
        <Card className="p-6">
          <h2 className="text-white text-xl font-semibold mb-4">Location Access</h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Auto-detect location</div>
              <div className="text-zinc-400 text-sm">Allow app to use your current location</div>
            </div>
            <Button variant="secondary">Enable</Button>
          </div>
        </Card>
      </section>

      {/* Data & Privacy */}
      <section>
        <Card className="p-6">
          <h2 className="text-white text-xl font-semibold mb-4">Data & Privacy</h2>
          <div className="space-y-3">
            <button className="w-full text-left text-white hover:text-zinc-300 transition-colors">
              Clear cached data
            </button>
            <button className="w-full text-left text-white hover:text-zinc-300 transition-colors">
              Export my data
            </button>
            <button className="w-full text-left text-red-400 hover:text-red-300 transition-colors">
              Delete all data
            </button>
          </div>
        </Card>
      </section>

      {/* About */}
      <section>
        <Card className="p-6">
          <h2 className="text-white text-xl font-semibold mb-4">About</h2>
          <div className="space-y-2 text-zinc-400">
            <p>WeatherApp v1.0.0</p>
            <p>Built with React, TypeScript, and Tailwind CSS</p>
            <p>Weather data provided by OpenWeatherMap</p>
          </div>
        </Card>
      </section>
    </div>
  );
};