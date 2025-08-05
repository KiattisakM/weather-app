import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';
import { Link } from 'react-router-dom';

const mockFavorites = [
  { id: '1', name: 'New York', country: 'United States', temp: '72°F', condition: 'Sunny', icon: '☀️' },
  { id: '2', name: 'London', country: 'United Kingdom', temp: '18°C', condition: 'Cloudy', icon: '☁️' },
  { id: '3', name: 'Tokyo', country: 'Japan', temp: '25°C', condition: 'Partly Cloudy', icon: '⛅' },
  { id: '4', name: 'Sydney', country: 'Australia', temp: '22°C', condition: 'Rainy', icon: '🌧️' },
];

export const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState(mockFavorites);

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  };

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-5xl font-extrabold mb-2">Favorites</h1>
          <p className="text-gray-300 text-lg">Quick access to your saved locations</p>
        </div>
        <Link to="/search">
          <Button>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Location
          </Button>
        </Link>
      </section>

      {/* Favorites Grid */}
      <section>
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favorites.map((location) => (
              <Card key={location.id} className="p-6 hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{location.icon}</div>
                    <div>
                      <h3 className="text-white text-xl font-semibold">{location.name}</h3>
                      <p className="text-zinc-400">{location.country}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => removeFavorite(location.id)}
                    className="text-zinc-400 hover:text-red-400 transition-colors p-1"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-white text-3xl font-bold">{location.temp}</div>
                    <div className="text-zinc-400 text-sm">{location.condition}</div>
                  </div>
                  
                  <Link to={`/location/${location.id}`}>
                    <Button variant="secondary" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
                
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Last updated</span>
                    <span className="text-white">5 min ago</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="text-6xl mb-6">⭐</div>
            <h3 className="text-white text-2xl font-semibold mb-4">No Favorites Yet</h3>
            <p className="text-zinc-400 mb-6">
              Add locations to your favorites for quick access to their weather information
            </p>
            <Link to="/search">
              <Button>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Locations
              </Button>
            </Link>
          </Card>
        )}
      </section>

      {/* Comparison View */}
      {favorites.length > 1 && (
        <section>
          <Card className="p-6">
            <h2 className="text-white text-xl font-semibold mb-4">Quick Comparison</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {favorites.map((location) => (
                <div key={location.id} className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="text-2xl mb-2">{location.icon}</div>
                  <div className="text-white font-semibold text-sm">{location.name}</div>
                  <div className="text-white text-lg font-bold">{location.temp}</div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      )}
    </div>
  );
};