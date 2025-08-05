import React from 'react';
import { Card } from '@/components/ui';
import { WeatherCard } from '@/components/weather/WeatherCard';
import { HourlyForecast } from '@/components/weather/HourlyForecast';
import { WeeklyForecast } from '@/components/weather/WeeklyForecast';

export const Home: React.FC = () => {
  return (
    <div className="py-8 space-y-8">
      {/* Hero Section with Current Weather */}
      <section className="text-center">
        <h1 className="text-white text-6xl font-extrabold mb-4">
          Good Morning
        </h1>
        <p className="text-gray-300 text-xl mb-8">
          Here's today's weather in your location
        </p>
      </section>

      {/* Current Weather Card */}
      <section>
        <WeatherCard />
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

      {/* Weather Details */}
      <section>
        <h2 className="text-white text-2xl font-bold mb-6">Weather Details</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center p-6">
            <div className="text-zinc-400 text-sm mb-2">UV Index</div>
            <div className="text-white text-2xl font-bold">5</div>
            <div className="text-zinc-400 text-xs">Moderate</div>
          </Card>
          
          <Card className="text-center p-6">
            <div className="text-zinc-400 text-sm mb-2">Humidity</div>
            <div className="text-white text-2xl font-bold">68%</div>
            <div className="text-zinc-400 text-xs">Comfortable</div>
          </Card>
          
          <Card className="text-center p-6">
            <div className="text-zinc-400 text-sm mb-2">Wind</div>
            <div className="text-white text-2xl font-bold">12 mph</div>
            <div className="text-zinc-400 text-xs">NE</div>
          </Card>
          
          <Card className="text-center p-6">
            <div className="text-zinc-400 text-sm mb-2">Pressure</div>
            <div className="text-white text-2xl font-bold">30.2</div>
            <div className="text-zinc-400 text-xs">in Hg</div>
          </Card>
        </div>
      </section>
    </div>
  );
};