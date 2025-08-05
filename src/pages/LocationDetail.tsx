import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { WeatherCard, HourlyForecast, WeeklyForecast } from '@/components/weather';

export const LocationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="py-8 space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm">
        <Link to="/" className="text-zinc-400 hover:text-white transition-colors">
          Home
        </Link>
        <span className="text-zinc-600">/</span>
        <span className="text-white">New York, NY</span>
      </nav>

      {/* Location Header */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-5xl font-extrabold mb-2">New York, NY</h1>
          <p className="text-gray-300 text-lg">United States • Last updated 5 minutes ago</p>
        </div>
        <Button variant="secondary">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Add to Favorites
        </Button>
      </section>

      {/* Current Weather */}
      <section>
        <WeatherCard />
      </section>

      {/* Detailed Weather Information */}
      <section>
        <h2 className="text-white text-2xl font-bold mb-6">Detailed Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">UV Index</h3>
              <div className="text-2xl">☀️</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">5</div>
            <div className="text-zinc-400 text-sm">Moderate • Peak at 1 PM</div>
            <div className="mt-4 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-yellow-500 w-1/2"></div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Humidity</h3>
              <div className="text-2xl">💧</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">68%</div>
            <div className="text-zinc-400 text-sm">Comfortable • Dew point 55°F</div>
            <div className="mt-4 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-2/3"></div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Wind</h3>
              <div className="text-2xl">💨</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">12 mph</div>
            <div className="text-zinc-400 text-sm">NE • Gusts up to 18 mph</div>
            <div className="mt-4 flex items-center">
              <div className="w-8 h-8 border-2 border-zinc-600 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-2 border-r-2 border-b-4 border-transparent border-b-white transform rotate-45"></div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Pressure</h3>
              <div className="text-2xl">🌡️</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">30.2</div>
            <div className="text-zinc-400 text-sm">in Hg • Steady</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Visibility</h3>
              <div className="text-2xl">👁️</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">10</div>
            <div className="text-zinc-400 text-sm">miles • Clear</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Precipitation</h3>
              <div className="text-2xl">🌧️</div>
            </div>
            <div className="text-white text-3xl font-bold mb-2">0.0</div>
            <div className="text-zinc-400 text-sm">inches • Last 24h</div>
          </Card>
        </div>
      </section>

      {/* Hourly Forecast */}
      <section>
        <h2 className="text-white text-2xl font-bold mb-6">Hourly Forecast</h2>
        <HourlyForecast />
      </section>

      {/* 7-Day Forecast */}
      <section>
        <h2 className="text-white text-2xl font-bold mb-6">7-Day Forecast</h2>
        <WeeklyForecast />
      </section>
    </div>
  );
};