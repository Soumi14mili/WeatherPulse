import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { WeatherProvider } from './context/WeatherContext';
import { FavoritesProvider } from './context/FavoritesContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FavoritesProvider>
          <WeatherProvider>
            <App />
            <Toaster
              position="bottom-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'rgba(11, 18, 32, 0.94)',
                  color: '#e6edf7',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                  padding: '10px 16px',
                  fontSize: '13px',
                  fontFamily: 'Manrope, sans-serif',
                },
              }}
            />
          </WeatherProvider>
        </FavoritesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
