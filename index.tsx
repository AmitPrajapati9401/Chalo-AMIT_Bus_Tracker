import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DesignProvider } from './contexts/DesignContext';
import { AnimationProvider } from './contexts/AnimationContext';
import { ThemeProvider } from './contexts/ThemeContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Register Service Worker for offline functionality
const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    // Construct the absolute URL to the service worker to avoid cross-origin issues in the dev environment.
    const swUrl = `${window.location.origin}/service-worker.js`;
    navigator.serviceWorker.register(swUrl)
      .then(registration => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch(error => {
        // Suppress the specific "invalid state" error which can occur during development/hot-reload
        if (error.message && error.message.includes('invalid state')) {
            return;
        }
        console.error('Service Worker registration failed:', error);
      });
  }
};

if (document.readyState === 'complete') {
  registerServiceWorker();
} else {
  window.addEventListener('load', registerServiceWorker);
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <DesignProvider>
      <ThemeProvider>
        <AnimationProvider>
          <App />
        </AnimationProvider>
      </ThemeProvider>
    </DesignProvider>
  </React.StrictMode>
);