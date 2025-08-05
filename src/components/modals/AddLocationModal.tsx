import React, { useState } from 'react';
import { Modal, Button, Input } from '@/components/ui';
import { debounce } from '@/utils/helpers';

interface AddLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (location: { name: string; country: string; id: string }) => void;
}

const mockLocations = [
  { id: '1', name: 'Paris', country: 'France' },
  { id: '2', name: 'Berlin', country: 'Germany' },
  { id: '3', name: 'Madrid', country: 'Spain' },
  { id: '4', name: 'Rome', country: 'Italy' },
];

export const AddLocationModal: React.FC<AddLocationModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof mockLocations>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = debounce((query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      const filtered = mockLocations.filter(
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
    handleSearch(value);
  };

  const handleAddLocation = (location: typeof mockLocations[0]) => {
    onAdd(location);
    setSearchQuery('');
    setSearchResults([]);
    onClose();
  };

  const handleClose = () => {
    setSearchQuery('');
    setSearchResults([]);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add Location" className="max-w-lg">
      <div className="space-y-4">
        <Input
          type="text"
          placeholder="Search for cities..."
          value={searchQuery}
          onChange={handleInputChange}
          className="w-full"
        />
        
        <div className="max-h-64 overflow-y-auto">
          {isSearching ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              <span className="ml-2 text-zinc-400">Searching...</span>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="space-y-2">
              {searchResults.map((location) => (
                <button
                  key={location.id}
                  onClick={() => handleAddLocation(location)}
                  className="w-full p-3 text-left bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{location.name}</div>
                      <div className="text-zinc-400 text-sm">{location.country}</div>
                    </div>
                    <div className="text-zinc-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : searchQuery.trim() ? (
            <div className="text-center py-8 text-zinc-400">
              <div className="text-4xl mb-2">🔍</div>
              <p>No locations found</p>
            </div>
          ) : null}
        </div>
        
        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
};