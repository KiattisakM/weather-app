import React from 'react';
import { Modal, Button } from '@/components/ui';

interface LocationPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAllow: () => void;
  onDeny: () => void;
}

export const LocationPermissionModal: React.FC<LocationPermissionModalProps> = ({
  isOpen,
  onClose,
  onAllow,
  onDeny,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-md">
      <div className="text-center p-6">
        <div className="text-6xl mb-6">📍</div>
        <h2 className="text-white text-2xl font-bold mb-4">
          Allow Location Access?
        </h2>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          WeatherApp would like to access your location to provide accurate weather 
          information for your current area. Your location data will not be shared 
          with third parties.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            variant="secondary" 
            onClick={onDeny}
            className="flex-1"
          >
            Not Now
          </Button>
          <Button 
            onClick={onAllow}
            className="flex-1"
          >
            Allow Location
          </Button>
        </div>
        
        <p className="text-zinc-500 text-xs mt-4">
          You can change this setting later in the app preferences
        </p>
      </div>
    </Modal>
  );
};