import { AnimatePresence, motion } from 'framer-motion'
import { Activity, MapPin, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { href, routes } from '../router'
import { useWeather } from '../weather'

export function Logo() {
  return (
    <a href={href('home')} className="flex items-center gap-2.5">
      <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-pulse/10 ring-1 ring-pulse/30">
        <span className="anim-ping-ring absolute inset-1 rounded-lg ring-1 ring-pulse/50" />
        <Activity className="h-4 w-4 text-pulse" strokeWidth={2.5} />
      </span>
      <span className="text-[15px] font-semibold tracking-tight">
        Weather<span className="text-pulse">Pulse</span>
      </span>
    </a>
  )
}

export function Nav({ route }) {
  const { place, setPickerOpen } = useWeather()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [route])

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
          scrolled ? 'glass bg-ink/60 shadow-2xl shadow-black/40' : 'border border-transparent'
        }`}
      >
        <Logo />
        <div className="hidden items-center gap-1 rounded-full bg-white/[0.03] p-1 ring-1 ring-line md:flex">
          {routes.map((r) => (
            <a
              key={r.id}
              href={href(r.id)}
              className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                route === r.id ? 'text-ink' : 'text-mist hover:text-frost'
              }`}
            >
              {route === r.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-pulse"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative font-medium">{r.label}</span>
            </a>
          ))}
        </div>
        <button
          onClick={() => setPickerOpen(true)}
          className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-sm text-mist transition-colors hover:bg-white/5 hover:text-frost lg:flex"
        >
          <MapPin className="h-4 w-4 text-pulse" />
          {place.name}
        </button>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass mx-auto mt-2 flex max-w-7xl flex-col rounded-2xl bg-ink/90 p-2 md:hidden"
          >
            {routes.map((r) => (
              <a
                key={r.id}
                href={href(r.id)}
                className={`rounded-xl px-4 py-3 text-sm ${route === r.id ? 'bg-pulse/10 text-pulse' : 'text-mist'}`}
              >
                {r.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setPickerOpen(true)
              }}
              className="mt-1 flex items-center gap-2 border-t border-line px-4 py-3 text-left text-sm text-frost"
            >
              <MapPin className="h-4 w-4 text-pulse" />
              <span>{place.name}</span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-mist">Change</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-mist">
            Hyperlocal weather, air and health intelligence — refreshed every 60 seconds from 40,000+ stations.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/60">Explore</div>
          <div className="mt-4 grid gap-2">
            {routes.map((r) => (
              <a key={r.id} href={href(r.id)} className="text-mist transition-colors hover:text-pulse">
                {r.label}
              </a>
            ))}
          </div>
        </div>
        <div className="text-sm">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/60">Status</div>
          <div className="mt-4 flex items-center gap-2 text-mist">
            <span className="h-2 w-2 rounded-full bg-pulse shadow-[0_0_10px] shadow-pulse" /> All systems live
          </div>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center font-mono text-[11px] text-mist/50">
        © 2025 WeatherPulse · Demo data
      </div>
    </footer>
  )
}

export function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}

export function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="anim-drift absolute -left-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-pulse/[0.07] blur-[120px]" />
      <div
        className="anim-drift absolute -right-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-sky/[0.07] blur-[120px]"
        style={{ animationDelay: '-6s' }}
      />
      <div className="grain absolute inset-0 opacity-60" />
    </div>
  )
}
