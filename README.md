<div align="center">

<img src="public/screenshots/dashboard.png" alt="WeatherPulse Dashboard" width="100%" style="border-radius:16px"/>

<h1>🌤️ WeatherPulse</h1>

<p><strong>An atmospheric dark-glass weather, air quality, and health intelligence dashboard matching the WeatherPulse Figma Make design — built with React 19, Vite 6, Tailwind CSS v4, Framer Motion, Recharts, and Open-Meteo.</strong></p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/Open--Meteo-Free_API-00A896?style=for-the-badge"/>
</p>

<p>
  <a href="https://github.com/Soumi14mili/WeatherPulse/stargazers"><img src="https://img.shields.io/github/stars/Soumi14mili/WeatherPulse?style=social"/></a>
  <a href="https://github.com/Soumi14mili/WeatherPulse/network/members"><img src="https://img.shields.io/github/forks/Soumi14mili/WeatherPulse?style=social"/></a>
</p>

</div>

---

## ✨ Key Views & Features

### 🌌 Overview (`#/`)
- **Three-Layer Weather-Reactive Hero (`WeatherScene` + `Hero`)**:
  - **`<SkyBackdrop />`**: Day/night atmospheric gradients, rotating conic-ray sun, cratered moon, 120 twinkling stars with shooting star, cumulus `CloudLayer`, heavy `CloudDeck`, and dual SVG lightning bolts.
  - **Transparent-Sky Landmark Cutouts**: 42 WebP architectural cutouts (35 Indian capitals/Agra + 7 world skylines, defaulting to New Delhi’s India Gate) graded dynamically with `landmarkFilter(sky, isDay)`.
  - **`<WeatherFront />`**: Foreground rain streaks, ground splashes, drifting snowflakes, multi-layer fog banks, and storm flashes.
- **Live Weather Card & Sky Switcher**: Open-Meteo current conditions and US AQI, 12-hour `AreaChart` sparkline, humidity/wind/UV/AQI stats, and a 7-mode **Sky animation** preview bar with **Live** reset.
- **Quick-Pick Cities & Location Picker (`LocationPicker`)**: `All of India` search modal covering 35 Indian landmark cities, 7 global cities, and Open-Meteo town search across India with Haversine nearest-capital landmark borrowing.
- **Global Marquee, Four Lenses, Stats & CTA**: Animated counters (`Counter`), spring hover cards, and editorial `Instrument Serif` + `Manrope` + `JetBrains Mono` typography.

### 🌦️ 10-Day Forecast (`#/forecast`)
- **Next 24 Hours Interactive Chart**: Segmented spring-pill tabs (`Temperature`, `Precipitation`, `Wind`) using Recharts `AreaChart`/`BarChart` plus a 16-hour strip.
- **10-Day Outlook, Daylight Arc & Metrics**: Animated range-gradient temperature bars, SVG Bezier sunrise-sunset tracker, and 6 environmental metric cards.

### 🫁 Air Quality (`#/air`)
- **US AQI Arc Gauge**: 270° animated circular gauge with 31 radial ticks and 5 EPA bands.
- **Six Pollutants, 24h Trend & Stations**: Animated limit bars for `PM2.5`, `PM10`, `O₃`, `NO₂`, `SO₂`, and `CO`, 24-hour colored `BarChart`, nearby stations list with ping dots, and guidance cards.

### ❤️ Health Intelligence (`#/health`)
- **Outdoor Wellness Score (`8.2 / 10`)**: Circular SVG ring, hydration target, and safe sun exposure window.
- **Condition Risks, Pollen, UV & Activities**: Individual ring cards (Migraine, Asthma, Arthritis, Heat stress), pollen count meters, spinning sun UV bell curve, and 10-segment animated activity score bars.

### 📊 Climate Analytics (`#/analytics`)
- **KPIs & Monthly Climate Chart**: Animated `Counter` KPIs and dual-axis `ComposedChart` (`2025` / `2024` toggle) comparing monthly average temperature against the 30-year baseline and rainfall.
- **52-Week Thermal Heatmap & Year in Numbers**: `52×7` temperature matrix and gradient bar counters.

---

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests (23 tests across 8 files)
npm test

# Build optimized production bundle
npm run build
```

---

## 📁 Project Structure

```text
src/
├── assets/
│   ├── landmarks/       # 8 global + Agra WebP cutouts & in/ (34 Indian capital WebPs)
│   └── thumbs/          # 42 96x96 WebP picker thumbnails
├── components/
│   ├── ErrorBoundary.jsx
│   ├── Hero.jsx
│   ├── Layout.jsx
│   ├── LocationPicker.jsx
│   ├── WeatherScene.jsx
│   └── ui.jsx
├── pages/
│   ├── Home.jsx
│   ├── Forecast.jsx
│   ├── AirQuality.jsx
│   ├── Health.jsx
│   └── Analytics.jsx
├── utils/
│   ├── placeCatalog.js
│   ├── routeParser.js
│   └── sceneMood.js
├── App.jsx
├── data.js
├── index.css
├── locations.js
├── main.jsx
├── router.js
└── weather.jsx
tests/
├── airQuality.test.js
├── analyticsHelpers.test.js
├── formatters.test.js
├── healthMetrics.test.js
├── locations.test.js
├── router.test.js
├── sceneAndData.test.js
└── weatherCodes.test.js
```

---

## 📜 License

Distributed under the MIT License.
