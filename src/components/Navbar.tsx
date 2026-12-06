import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { navSections, profile, type SectionId } from '../data/portfolioData'
import { scrollToSection, useScrollSpy } from '../hooks/useScrollSpy'
import { useOverlay } from '../hooks/useOverlay'
import { useTheme } from '../hooks/useTheme'

const ids = navSections.map((s) => s.id)

export default function Navbar() {
  const active = useScrollSpy<SectionId>(ids)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useOverlay(open, { Escape: () => setOpen(false) })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: SectionId) => {
    setOpen(false)
    // Laisse le drawer se fermer (et le scroll se débloquer) avant de défiler.
    requestAnimationFrame(() => scrollToSection(id))
  }

  return (
    <>
      {/* Barre de progression de lecture */}
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" style={{ scaleX: progress }} aria-hidden />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-canvas/80 backdrop-blur-xl' : 'border-b border-transparent bg-canvas/0'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Navigation principale">
          <a
            href="#profil"
            onClick={(e) => {
              e.preventDefault()
              go('profil')
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-sm font-bold text-canvas">GS</span>
            <span className="hidden text-sm font-semibold text-ink sm:inline md:hidden xl:inline">{profile.fullName}</span>
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navSections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(s.id)
                  }}
                  aria-current={active === s.id ? 'location' : undefined}
                  className={`relative block rounded-lg px-2.5 py-1.5 text-sm lg:px-3 font-medium whitespace-nowrap transition-colors ${
                    active === s.id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg bg-subtle-2 ring-1 ring-line-strong/60"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-line bg-surface text-ink transition hover:border-line-strong hover:bg-subtle-2"
              aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Mode sombre activé — passer en clair' : 'Mode clair activé — passer en sombre'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ y: 14, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -14, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a href={profile.cvUrl} download className="btn-primary !px-3.5 !py-2">
              <Download className="h-4 w-4" />
              <span className="hidden xl:inline">{profile.cvLabel}</span>
              <span className="xl:hidden">CV</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-ink md:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed inset-x-3 top-3 z-[80] rounded-2xl border border-line bg-surface p-4 shadow-2xl md:hidden"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="mb-2 flex items-center justify-between pl-2">
                <span className="text-sm font-semibold text-ink">{profile.fullName}</span>
                <button type="button" onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-ink hover:bg-subtle-2" aria-label="Fermer le menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul>
                {navSections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(s.id)
                      }}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium ${
                        active === s.id ? 'bg-subtle-2 text-ink' : 'text-muted hover:bg-subtle-2'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={profile.cvUrl} download className="btn-primary mt-3 w-full">
                <Download className="h-4 w-4" />
                {profile.cvLabel}
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
