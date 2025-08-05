import React from 'react';
import { Modal, Button } from '@/components/ui';
import { WeatherAlert } from '@/types';

interface WeatherAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  alert: WeatherAlert | null;
}

const severityColors = {
  minor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  moderate: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  severe: 'text-red-400 bg-red-400/10 border-red-400/20',
  extreme: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
};

const typeIcons = {
  warning: '⚠️',
  watch: '👁️',
  advisory: 'ℹ️',
};

export const WeatherAlertModal: React.FC<WeatherAlertModalProps> = ({
  isOpen,
  onClose,
  alert,
}) => {
  if (!alert) return null;

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-lg">
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-6">
          <div className="text-4xl">{typeIcons[alert.type]}</div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-white text-xl font-bold">{alert.title}</h2>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${severityColors[alert.severity]}`}>
                {alert.severity.toUpperCase()}
              </span>
            </div>
            <p className="text-zinc-400 text-sm">{alert.location}</p>
          </div>
        </div>
        
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-white font-semibold mb-2">Description</h3>
            <p className="text-zinc-300 leading-relaxed">{alert.description}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="text-zinc-400 mb-1">Starts</h4>
              <p className="text-white">{formatTime(alert.startTime)}</p>
            </div>
            <div>
              <h4 className="text-zinc-400 mb-1">Ends</h4>
              <p className="text-white">{formatTime(alert.endTime)}</p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3">
          <Button variant="secondary" onClick={onClose}>
            Dismiss
          </Button>
          <Button onClick={onClose}>
            Got It
          </Button>
        </div>
      </div>
    </Modal>
  );
};