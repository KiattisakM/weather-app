import React from 'react';
import { Card } from '@/components/ui';

const weeklyData = [
  { day: 'Today', icon: '☀️', high: '78°', low: '65°', description: 'Sunny', precipitation: '0%' },
  { day: 'Thu', icon: '⛅', high: '76°', low: '62°', description: 'Partly Cloudy', precipitation: '20%' },
  { day: 'Fri', icon: '🌧️', high: '72°', low: '58°', description: 'Light Rain', precipitation: '70%' },
  { day: 'Sat', icon: '⛈️', high: '69°', low: '55°', description: 'Thunderstorms', precipitation: '90%' },
  { day: 'Sun', icon: '☁️', high: '71°', low: '57°', description: 'Cloudy', precipitation: '30%' },
  { day: 'Mon', icon: '⛅', high: '74°', low: '60°', description: 'Partly Cloudy', precipitation: '10%' },
  { day: 'Tue', icon: '☀️', high: '77°', low: '63°', description: 'Sunny', precipitation: '0%' },
];

export const WeeklyForecast: React.FC = () => {
  return (
    <Card className="p-4">
      <div className="space-y-3">
        {weeklyData.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="text-white font-medium w-12">{day.day}</div>
              <div className="text-2xl">{day.icon}</div>
              <div className="flex-1">
                <div className="text-white text-sm font-medium">{day.description}</div>
                <div className="text-blue-400 text-xs">{day.precipitation} chance</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-zinc-400 text-sm">{day.low}</div>
              <div className="w-16 h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full"></div>
              <div className="text-white font-semibold">{day.high}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};