import React from 'react';
import { Card } from '@/components/ui';

export const WeatherCard: React.FC = () => {
  return (
    <Card className="text-center p-8 max-w-2xl mx-auto">
      <div className="flex flex-col items-center space-y-6">
        {/* Weather Icon */}
        <div className="text-8xl">☀️</div>
        
        {/* Temperature */}
        <div className="space-y-2">
          <div className="text-white text-7xl font-bold">72°</div>
          <div className="text-zinc-400 text-lg">Feels like 75°</div>
        </div>
        
        {/* Condition */}
        <div className="space-y-1">
          <div className="text-white text-2xl font-semibold">Sunny</div>
          <div className="text-zinc-400">Clear skies throughout the day</div>
        </div>
        
        {/* High/Low */}
        <div className="flex items-center space-x-6 text-lg">
          <div className="text-zinc-400">
            <span className="text-white font-semibold">H: 78°</span>
          </div>
          <div className="w-px h-6 bg-zinc-700"></div>
          <div className="text-zinc-400">
            <span className="text-white font-semibold">L: 65°</span>
          </div>
        </div>
      </div>
    </Card>
  );
};