import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import RouteLoadingSkeleton from './components/common/RouteLoadingSkeleton';

const HomePage = lazy(() => import('./pages/HomePage'));
const ForecastPage = lazy(() => import('./pages/ForecastPage'));
const AirQualityPage = lazy(() => import('./pages/AirQualityPage'));
const HealthAdvisorPage = lazy(() => import('./pages/HealthAdvisorPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const MapPage = lazy(() => import('./pages/MapPage'));

function App() {
  const location = useLocation();

  return (
    <div className="grain" style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
      <div className="ambient-glow anim-drift" />

      <Navbar />

      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingSkeleton />}>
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
        </Suspense>
      </ErrorBoundary>

      <Footer />
    </div>
  );
}

export default App;
