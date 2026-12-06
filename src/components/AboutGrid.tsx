import { motion } from 'framer-motion'
import { Dumbbell, FlaskConical, Globe2, Sparkles, Trophy, UserRound } from 'lucide-react'
import { aboutCards, sportCard, type AboutCard, type SportBlock } from '../data/portfolioData'
import { Reveal, RichText } from './ui'

const cardIcons: Record<AboutCard['icon'], { icon: typeof UserRound; tint: string }> = {
  user: { icon: UserRound, tint: 'bg-accent/10 text-accent ring-accent/20' },
  flask: { icon: FlaskConical, tint: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400' },
  globe: { icon: Globe2, tint: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400' },
}

const blockStyle: Record<SportBlock['icon'], { icon: typeof Dumbbell; tint: string; badge: string }> = {
  dumbbell: {
    icon: Dumbbell,
    tint: 'bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300',
  },
  trophy: {
    icon: Trophy,
    tint: 'bg-sky-500/15 text-sky-600 ring-sky-500/30 dark:text-sky-400',
    badge: 'bg-sky-500/10 text-sky-700 ring-sky-500/25 dark:text-sky-300',
  },
}

const hover = { y: -4 }
const spring = { type: 'spring', stiffness: 320, damping: 24 } as const

function Badge({ children, className }: { children: string; className: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.7rem] font-semibold tracking-tight ring-1 ${className}`}>
      {children}
    </span>
  )
}

export default function AboutGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      {/* Colonne gauche : profil ingénieur / technique / international */}
      <div className="flex flex-col gap-4 lg:gap-5">
        {aboutCards.map((c, i) => {
          const { icon: Icon, tint } = cardIcons[c.icon]
          return (
            <Reveal key={c.id} delay={i * 0.06} className="flex-1">
              <motion.article
                whileHover={hover}
                transition={spring}
                className="card group flex h-full items-center gap-4 p-5 hover:border-line-strong hover:shadow-[0_14px_34px_-18px_rgb(15_23_42/0.25)] sm:p-6 dark:hover:shadow-[0_14px_34px_-18px_rgb(0_0_0/0.7)]"
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tint}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <Badge className="bg-subtle-2 text-ink/80 ring-line">{c.badge}</Badge>
                  <h3 className="mt-2.5 text-base font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    <RichText text={c.text} />
                  </p>
                </div>
              </motion.article>
            </Reveal>
          )
        })}
      </div>

      {/* Colonne droite : carte vedette sport & sponsoring */}
      <Reveal delay={0.12} className="h-full">
        <motion.article
          whileHover={hover}
          transition={spring}
          className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.09] via-surface to-accent/[0.07] p-5 shadow-[0_0_0_1px_rgb(16_185_129/0.05),0_18px_40px_-24px_rgb(16_185_129/0.45)] sm:p-7"
        >
          {/* Liseré lumineux */}
          <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
          <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative">
            <Badge className="bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300">{sportCard.badge}</Badge>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">{sportCard.title}</h3>
          </div>

          {/* Sous-blocs en étapes */}
          <ol className="relative mt-6 flex-1 space-y-4">
            {sportCard.blocks.map((b, i) => {
              const s = blockStyle[b.icon]
              const Icon = s.icon
              return (
                <li key={b.id} className="relative flex gap-4">
                  {i < sportCard.blocks.length - 1 && (
                    <span aria-hidden className="absolute top-12 bottom-[-1rem] left-[21px] hidden w-px sm:block bg-gradient-to-b from-line-strong to-transparent" />
                  )}
                  <span className={`relative z-10 hidden h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 backdrop-blur sm:grid ${s.tint}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl border border-line bg-surface/70 p-4 backdrop-blur-sm transition-colors hover:border-line-strong">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`grid h-7 w-7 place-items-center rounded-lg ring-1 sm:hidden ${s.tint}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[0.7rem] text-muted">0{i + 1}</span>
                      <Badge className={s.badge}>{b.badge}</Badge>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-ink">{b.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      <RichText text={b.text} />
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Pills */}
          <div className="relative mt-6 flex flex-wrap gap-2 border-t border-emerald-500/20 pt-5">
            {sportCard.pills.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {p}
              </span>
            ))}
          </div>
        </motion.article>
      </Reveal>
    </div>
  )
}
