import React from 'react';
import { Card } from '@/components/ui';

const hourlyData = [
  { time: '12 PM', temp: '72°', icon: '☀️', precipitation: '0%' },
  { time: '1 PM', temp: '74°', icon: '☀️', precipitation: '0%' },
  { time: '2 PM', temp: '76°', icon: '⛅', precipitation: '10%' },
  { time: '3 PM', temp: '78°', icon: '☀️', precipitation: '5%' },
  { time: '4 PM', temp: '77°', icon: '⛅', precipitation: '15%' },
  { time: '5 PM', temp: '75°', icon: '🌧️', precipitation: '60%' },
  { time: '6 PM', temp: '73°', icon: '🌧️', precipitation: '80%' },
  { time: '7 PM', temp: '71°', icon: '⛅', precipitation: '30%' },
];

export const HourlyForecast: React.FC = () => {
  return (
    <Card className="p-4">
      <div className="flex overflow-x-auto gap-4 pb-2">
        {hourlyData.map((hour, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-center p-4 hover:bg-white/5 rounded-lg transition-colors"
          >
            <div className="text-zinc-400 text-sm mb-3">{hour.time}</div>
            <div className="text-3xl mb-3">{hour.icon}</div>
            <div className="text-white font-semibold mb-2">{hour.temp}</div>
            <div className="text-blue-400 text-xs">{hour.precipitation}</div>
          </div>
        ))}
      </div>
    </Card>
  );
};