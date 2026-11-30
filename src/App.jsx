import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import ForecastPage from './pages/ForecastPage';
import AirQualityPage from './pages/AirQualityPage';
import HealthAdvisorPage from './pages/HealthAdvisorPage';
import AnalyticsPage from './pages/AnalyticsPage';
import MapPage from './pages/MapPage';
import Footer from './components/layout/Footer';

function App() {
  const location = useLocation();

  return (
    <div className="grain" style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
      {/* Ambient background glow */}
      <div className="ambient-glow anim-drift" />

      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <Routes location={location}>
            <Route path="/"            element={<HomePage />} />
            <Route path="/forecast"    element={<ForecastPage />} />
            <Route path="/air-quality" element={<AirQualityPage />} />
            <Route path="/health"      element={<HealthAdvisorPage />} />
            <Route path="/analytics"   element={<AnalyticsPage />} />
            <Route path="/map"         element={<MapPage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
