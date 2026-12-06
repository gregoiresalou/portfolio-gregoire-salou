import { motion } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { scrollToSection } from '../hooks/useScrollSpy'
import AboutGrid from './AboutGrid'
import { Reveal } from './ui'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

export default function ProfileSection() {
  return (
    <section id="profil" className="relative scroll-mt-20 overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-24">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative shrink-0 self-start lg:order-last lg:self-center"
        >
          <div aria-hidden className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent/30 via-transparent to-success/25 blur-2xl lg:rounded-[2rem]" />
          <img
            src={profile.photoUrl}
            alt={`Photo de profil de ${profile.fullName}`}
            width={900}
            height={1600}
            fetchPriority="high"
            className="relative h-28 w-28 rounded-full border border-line object-cover object-[50%_50%] shadow-lg shadow-slate-900/10 ring-4 ring-surface sm:h-36 sm:w-36 lg:aspect-[4/5] lg:h-auto lg:w-72 lg:rounded-3xl xl:w-80 dark:shadow-black/40"
          />
        </motion.div>
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1 {...fadeUp(0.06)} className="mt-6 text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {profile.fullName}
          </motion.h1>

          <motion.p {...fadeUp(0.12)} className="mt-4 text-lg font-medium text-ink/80 sm:text-xl">
            {profile.subtitle}
          </motion.p>

          <motion.p {...fadeUp(0.18)} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.pitch}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="button" className="btn-primary group !px-5 !py-3" onClick={() => scrollToSection('projets')}>
              Découvrir mes projets
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <a href={profile.cvUrl} download className="btn-secondary !px-5 !py-3">
              <Download className="h-4 w-4" />
              {profile.cvLabel}
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap text-muted sm:ml-2">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
          </motion.div>
        </div>
        </div>

        {/* Grille Bento « Qui suis-je ? » */}
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink">Qui suis-je ?</h2>
          </Reveal>
          <AboutGrid />
        </div>
      </div>
    </section>
  )
}
