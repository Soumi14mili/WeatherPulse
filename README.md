<div align="center">

<img src="public/screenshots/dashboard.png" alt="WeatherPulse Dashboard" width="100%" style="border-radius:16px"/>

<h1>🌤️ WeatherPulse</h1>

<p><strong>An atmospheric dark-glass weather, air quality, and health intelligence dashboard built with React 19, Vite 6, Recharts, Leaflet, and Open-Meteo.</strong></p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/Open--Meteo-Free_API-00A896?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Leaflet-Maps-199900?style=for-the-badge&logo=leaflet&logoColor=white"/>
</p>

<p>
  <a href="https://github.com/Soumi14mili/WeatherPulse/stargazers"><img src="https://img.shields.io/github/stars/Soumi14mili/WeatherPulse?style=social"/></a>
  <a href="https://github.com/Soumi14mili/WeatherPulse/network/members"><img src="https://img.shields.io/github/forks/Soumi14mili/WeatherPulse?style=social"/></a>
</p>

</div>

---

## ✨ Key Views & Features

### 🌌 Overview (`/`)
- **Atmospheric Hero**: Storm backdrop (`hero-storm.jpg`), real-time weather animation canvas for precipitation/fog/storms, falling rain streak layer, and a live weather summary card (`ConditionGlyph`, 12-hour `TempSparkline`, humidity, wind speed, UV, and AQI).
- **Global City Marquee & Four Lenses**: Continuous ticker bar plus interactive navigation cards linking directly into Forecast, Air Quality, Health, and Analytics.

### 🌦️ 10-Day Forecast (`/forecast`)
- **Next 24 Hours Interactive Chart**: Segmented toggle between **Temperature** (with dashed feels-like overlay), **Precipitation** probability bars, and **Wind** velocity curves (`Recharts`).
- **Scrollable Hourly Strip & 10-Day Outlook**: Range bars scaled to the weekly min/max temperature span, alongside a live **Daylight Arc** sunrise/sunset tracker and 6 environmental metric cards.

### 🫁 Air Quality (`/air-quality`)
- **US AQI Arc Gauge**: 270° circular gauge with tick marks and 5 EPA category bands.
- **Six Tracked Pollutants**: Cards for `PM₂.₅`, `PM₁₀`, `O₃`, `NO₂`, `SO₂`, and `CO` showing limit percentages, 24-hour trajectory bar chart, nearby station breakdown, and exposure guidance.

### ❤️ Health Intelligence (`/health`)
- **Outdoor Wellness Ring**: Composite score with daily hydration target and safe sun exposure window.
- **Condition Risk Indices & UV Bell Curve**: Individual ring gauges for Migraine, Asthma, Arthritis, and Heat stress, pollen breakdown bars, chronological daytime UV curve (`06:00–19:00`), and 10-segment activity rating cards.

### 📊 Climate Analytics (`/analytics`)
- **KPIs & Dual-Axis Chart**: Monthly temperature vs. 30-year baseline line with rainfall bars (`2025` / `2024` switcher).
- **52-Week Thermal Heatmap & Year in Numbers**: Full-year `52×7` temperature matrix and pill gauges.

### 🗺️ Interactive Radar Map (`/map`)
- **Dark Basemap & Rain Radar**: Esri World Dark Gray basemap paired with live RainViewer precipitation radar (`maxNativeZoom: 7`), tap-anywhere Open-Meteo coordinate popups, GPS location dot with accuracy radius, and optional OpenWeatherMap tile overlays (`Clouds`, `Temp`, `Wind`).

---

## 🚀 Tech Stack & Architecture

| Technology | Purpose |
|---|---|
| **React 19 + React Router 7** | Route-level `React.lazy` + `Suspense` UI architecture with `ErrorBoundary` |
| **Vite 6 + vite-plugin-pwa** | Vendor chunk splitting (`react`, `recharts`, `framer-motion`, `leaflet`) & PWA manifest |
| **Instrument Serif / Manrope / JetBrains Mono** | Editorial typography and telemetry labels on an obsidian glass palette (`#060a13` / `#5eead4`) |
| **Recharts** | Temperature, precipitation, wind, UV, AQI, and annual climate charts |
| **Leaflet + react-leaflet** | Interactive map with Esri Dark Gray tiles & RainViewer radar |
| **Open-Meteo APIs** | Weather, 10-day forecasts, US AQI, and city geocoding (no API key required) |
| **Node.js `node:test`** | Built-in zero-dependency unit test suite |

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+ (Node 26 supported)
- npm

### Installation & Commands

```bash
# Clone the repository
git clone https://github.com/Soumi14mili/WeatherPulse.git
cd WeatherPulse

# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Run unit tests
npm test

# Build optimized production bundle
npm run build
```

### Optional: OpenWeatherMap Tile Layers

Rain radar works immediately via **RainViewer** with no key. To enable `Clouds`, `Temp`, and `Wind` tile layers on `/map`, add an API key in `.env`:

```env
VITE_OWM_API_KEY=your_openweathermap_api_key_here
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── air/             # UsAqiGauge, PollutantGrid, AqiHistoryChart, NearbyStationsCard, AirAdviceRow
│   ├── analytics/       # ClimateKpiRow, MonthlyClimateChart, TemperatureHeatmap, YearInNumbersCard
│   ├── animations/      # WeatherAnimationCanvas + particle engine integration
│   ├── common/          # ConditionGlyph, ErrorBoundary, RouteLoadingSkeleton, SearchBar
│   ├── forecast/        # HourlyChartSection, HourlyStrip, TenDayOutlook, DaylightArc, ForecastMetricsGrid
│   ├── health/          # WellnessRing, WellnessBanner, ConditionRiskCard, PollenBreakdownCard, UvDaylightChart, ActivityForecastGrid
│   ├── home/            # RainLayer, TempSparkline, LiveWeatherCard, CityTicker, AtmosphereLenses, NetworkStatsBanner
│   ├── layout/          # Navbar, Footer, PageWrapper
│   └── map/             # WeatherMap, MapWeatherOverlay
├── context/             # WeatherContext, ThemeContext, FavoritesContext
├── pages/               # HomePage, ForecastPage, AirQualityPage, HealthAdvisorPage, AnalyticsPage, MapPage
├── services/            # weatherService, airQualityService, geocodingService (AbortController timeouts)
├── styles/              # tokens.js shared palette, typography, and glass card tokens
└── utils/               # formatters, healthMetrics, analyticsHelpers, weatherCodes, animationEngine
tests/
├── airQuality.test.js
├── analyticsHelpers.test.js
├── formatters.test.js
├── healthMetrics.test.js
└── weatherCodes.test.js
```

---

## 🌐 APIs Used

| API | Usage | Key Required? |
|---|---|---|
| [Open-Meteo](https://open-meteo.com/) | Current weather & 10-day hourly/daily forecasts | ❌ No |
| [Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api) | US AQI + 6 tracked pollutants | ❌ No |
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | City search + Nominatim reverse geocoding | ❌ No |
| [Esri World Dark Gray](https://www.arcgis.com/) | Dark interactive basemap tiles | ❌ No |
| [RainViewer](https://www.rainviewer.com/api.html) | Live precipitation radar tiles | ❌ No |
| [OpenWeatherMap](https://openweathermap.org/api) | Optional Cloud / Temp / Wind overlays | ✅ Free tier |

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">

Made with ❤️ by [Soumi14mili](https://github.com/Soumi14mili)

</div>
