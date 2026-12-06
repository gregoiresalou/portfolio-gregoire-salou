import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Languages, Network, Search, ShieldCheck, Sparkles, Cloud } from 'lucide-react'
import { languages, skillGroups, strengths, type SkillCategory } from '../data/portfolioData'
import { Reveal, Section, SectionHeader } from './ui'

type Filter = 'Tout' | SkillCategory

const groupIcons: Record<SkillCategory, typeof ShieldCheck> = {
  'Sécurité & Défense': ShieldCheck,
  'Systèmes & Réseaux': Network,
  'Virtualisation & Cloud': Cloud,
  'Audit & Pentest': Search,
  'Développement & OS': Code2,
}

const filters: { id: Filter; label: string }[] = [
  { id: 'Tout', label: 'Tout' },
  ...skillGroups.map((g) => ({ id: g.category as Filter, label: g.filterLabel })),
]

export default function SkillsSection() {
  const [filter, setFilter] = useState<Filter>('Tout')
  const visible = filter === 'Tout' ? skillGroups : skillGroups.filter((g) => g.category === filter)

  return (
    <Section id="competences" className="border-t border-line">
      <SectionHeader index="05" eyebrow="Compétences" title="Compétences techniques" />

      <Reveal>
        <div className="-mx-4 mb-6 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <div className="inline-flex gap-1 rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Filtrer les compétences">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={(e) => {
                  setFilter(f.id)
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
                }}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === f.id ? 'text-canvas' : 'text-muted hover:text-ink'
                }`}
              >
                {filter === f.id && (
                  <motion.span layoutId="skill-filter" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((g) => {
            const Icon = groupIcons[g.category]
            return (
              <motion.div
                key={g.category}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="card p-5 hover:border-line-strong"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink">{g.category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <span key={s} className="tag !px-2.5 !py-1 !text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="card h-full p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Languages className="h-4 w-4 text-accent" /> Langues
            </h3>
            <ul className="grid grid-cols-2 gap-3">
              {languages.map((l) => (
                <li key={l.name} className="rounded-xl border border-line bg-subtle px-4 py-3">
                  <p className="text-sm font-semibold text-ink">{l.name}</p>
                  <p className="font-mono text-xs text-muted">{l.level}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="card h-full p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Sparkles className="h-4 w-4 text-accent" /> Atouts
            </h3>
            <div className="flex flex-wrap gap-2">
              {strengths.map((s) => (
                <span key={s} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink/80">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
