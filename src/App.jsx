import { AnimatePresence } from 'framer-motion'
import { Ambient, Footer, Nav, PageShell } from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'
import { useRoute } from './router'
import Home from './pages/Home'
import Forecast from './pages/Forecast'
import AirQuality from './pages/AirQuality'
import Health from './pages/Health'
import Analytics from './pages/Analytics'
import { WeatherProvider } from './weather'
import { LocationPicker } from './components/LocationPicker'

const pages = { home: Home, forecast: Forecast, air: AirQuality, health: Health, analytics: Analytics }

export default function App() {
  const route = useRoute()
  const Page = pages[route]
  return (
    <WeatherProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <Ambient />
        <Nav route={route} />
        <ErrorBoundary>
          <AnimatePresence mode="wait">
            <PageShell key={route}>
              <Page />
            </PageShell>
          </AnimatePresence>
        </ErrorBoundary>
        <Footer />
        <LocationPicker />
      </div>
    </WeatherProvider>
  )
}
