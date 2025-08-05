import React, { useState } from 'react';
import { Button } from '@/components/ui';
import { cn } from '@/utils/cn';

export const Header: React.FC = () => {
  const [temperatureUnit, setTemperatureUnit] = useState<'C' | 'F'>('C');

  const toggleTemperatureUnit = () => {
    setTemperatureUnit(prev => prev === 'C' ? 'F' : 'C');
  };

  return (
    <header className="bg-black/80 backdrop-blur-[12px] border-b border-gray-800 h-16 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-white text-2xl font-bold">WeatherApp</h1>
          </div>

          {/* Current Location */}
          <div className="hidden sm:flex items-center space-x-2 text-zinc-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm">New York, NY</span>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Temperature Unit Toggle */}
            <button
              onClick={toggleTemperatureUnit}
              className={cn(
                'px-3 py-1 rounded-md text-sm font-medium transition-all duration-200',
                'bg-white/10 text-white hover:bg-white/20'
              )}
            >
              °{temperatureUnit}
            </button>

            {/* Refresh Button */}
            <button className="p-2 text-zinc-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>

            {/* User Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-sm font-semibold">U</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};