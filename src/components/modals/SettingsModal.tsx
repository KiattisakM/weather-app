import React, { useState } from 'react';
import { Modal, Button } from '@/components/ui';
import { UserPreferences } from '@/types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onSave: (preferences: UserPreferences) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onSave,
}) => {
  const [localPreferences, setLocalPreferences] = useState<UserPreferences>(preferences);

  const handleSave = () => {
    onSave(localPreferences);
    onClose();
  };

  const handleClose = () => {
    setLocalPreferences(preferences); // Reset to original
    onClose();
  };

  const updatePreference = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    setLocalPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateNotification = (key: keyof UserPreferences['notifications'], value: boolean) => {
    setLocalPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Quick Settings" className="max-w-md">
      <div className="space-y-6">
        {/* Temperature Unit */}
        <div>
          <h3 className="text-white font-semibold mb-3">Temperature Unit</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => updatePreference('temperatureUnit', 'celsius')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                localPreferences.temperatureUnit === 'celsius'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => updatePreference('temperatureUnit', 'fahrenheit')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                localPreferences.temperatureUnit === 'fahrenheit'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              °F
            </button>
          </div>
        </div>

        {/* Theme */}
        <div>
          <h3 className="text-white font-semibold mb-3">Theme</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => updatePreference('theme', 'dark')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                localPreferences.theme === 'dark'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Dark
            </button>
            <button
              onClick={() => updatePreference('theme', 'light')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                localPreferences.theme === 'light'
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Light
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-white font-semibold mb-3">Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-zinc-300 text-sm">Weather Alerts</span>
              <button
                onClick={() => updateNotification('alerts', !localPreferences.notifications.alerts)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  localPreferences.notifications.alerts ? 'bg-blue-600' : 'bg-zinc-600'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    localPreferences.notifications.alerts ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-zinc-300 text-sm">Daily Forecast</span>
              <button
                onClick={() => updateNotification('dailyForecast', !localPreferences.notifications.dailyForecast)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  localPreferences.notifications.dailyForecast ? 'bg-blue-600' : 'bg-zinc-600'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    localPreferences.notifications.dailyForecast ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-white/10">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
};