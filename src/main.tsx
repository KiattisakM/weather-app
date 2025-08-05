import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { 
  registerServiceWorker, 
  setupInstallPrompt, 
  requestNotificationPermission,
  registerBackgroundSync 
} from './utils/pwa'

// Initialize PWA features
const initializePWA = async () => {
  // Register service worker
  const registration = await registerServiceWorker();
  
  if (registration) {
    // Setup install prompt
    setupInstallPrompt();
    
    // Request notification permission (optional)
    const notificationPermission = await requestNotificationPermission();
    console.log('Notification permission:', notificationPermission);
    
    // Register background sync for weather data
    await registerBackgroundSync('weather-sync');
  }
};

// Initialize app
const initializeApp = () => {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root element not found');
  }

  // Remove loading spinner
  const loadingElement = rootElement.querySelector('.loading');
  if (loadingElement) {
    loadingElement.remove();
  }

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

// Start the app
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  initializePWA();
});

// Handle app updates
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    window.location.reload();
  });
}
