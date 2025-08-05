import React, { useState } from 'react';
import { Input, Card, Button } from '@/components/ui';
import { debounce } from '@/utils/helpers';

const mockSearchResults = [
  { id: '1', name: 'New York', country: 'United States', temp: '72°F', condition: 'Sunny' },
  { id: '2', name: 'London', country: 'United Kingdom', temp: '18°C', condition: 'Cloudy' },
  { id: '3', name: 'Tokyo', country: 'Japan', temp: '25°C', condition: 'Partly Cloudy' },
  { id: '4', name: 'Sydney', country: 'Australia', temp: '22°C', condition: 'Rainy' },
  { id: '5', name: 'Paris', country: 'France', temp: '20°C', condition: 'Sunny' },
];

export const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(mockSearchResults);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = debounce((query: string) => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      const filtered = mockSearchResults.filter(
        location =>
          location.name.toLowerCase().includes(query.toLowerCase()) ||
          location.country.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
      setIsSearching(false);
    }, 500);
  }, 300);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim()) {
      handleSearch(value);
    } else {
      setSearchResults(mockSearchResults);
    }
  };

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <section className="text-center">
        <h1 className="text-white text-5xl font-extrabold mb-4">
          Search Locations
        </h1>
        <p className="text-gray-300 text-lg">
          Find weather information for cities worldwide
        </p>
      </section>

      {/* Search Input */}
      <section className="max-w-2xl mx-auto">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search for cities..."
            value={searchQuery}
            onChange={handleInputChange}
            className="pl-12"
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section>
        {isSearching ? (
          <div className="text-center text-zinc-400">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
            Searching...
          </div>
        ) : (
          <div className="grid gap-4">
            {searchResults.length > 0 ? (
              searchResults.map((location) => (
                <Card key={location.id} className="p-6 hover:scale-[1.02] cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">🌍</div>
                      <div>
                        <h3 className="text-white text-xl font-semibold">{location.name}</h3>
                        <p className="text-zinc-400">{location.country}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-white text-2xl font-bold">{location.temp}</div>
                      <div className="text-zinc-400 text-sm">{location.condition}</div>
                    </div>
                    
                    <Button variant="secondary" size="sm">
                      Add to Favorites
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center text-zinc-400 py-12">
                <div className="text-6xl mb-4">🔍</div>
                <p>No locations found for "{searchQuery}"</p>
                <p className="text-sm mt-2">Try searching for a different city or country</p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};