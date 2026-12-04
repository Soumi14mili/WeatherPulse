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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
