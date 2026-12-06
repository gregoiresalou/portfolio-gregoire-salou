import { Award, Calendar, Flag, GraduationCap, MapPin, Terminal } from 'lucide-react'
import { certifications, education, practicePlatforms } from '../data/portfolioData'
import { Reveal, Section, SectionHeader } from './ui'

export default function EducationSection() {
  return (
    <Section id="formation" className="border-t border-line bg-surface/40">
      <SectionHeader index="04" eyebrow="Formation" title="Formation & pratique">
        Cursus académique, mobilité internationale et plateformes d'entraînement en cybersécurité.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Cursus académique */}
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
            <GraduationCap className="h-4 w-4 text-accent" /> Cursus académique
          </h3>
          <ol className="space-y-4">
            {education.map((ed, i) => (
              <Reveal key={ed.id} delay={i * 0.05}>
                <li className="card p-5 hover:border-line-strong sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-semibold text-ink">{ed.title}</h4>
                    {ed.current && (
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-400">
                        En cours
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink/80">{ed.institution}</p>
                  <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {ed.place}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {ed.dates}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{ed.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Certification + plateformes */}
        <div className="space-y-6">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Award className="h-4 w-4 text-accent" /> Certification
            </h3>
            {certifications.map((c) => (
              <Reveal key={c.title}>
                <div className="card flex items-center gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Flag className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{c.title}</p>
                    <p className="text-sm text-muted">{c.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Terminal className="h-4 w-4 text-accent" /> Plateformes de pratique
            </h3>
            <div className="space-y-4">
              {practicePlatforms.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.05}>
                  <div className="card card-hover p-5">
                    <p className="font-mono text-sm font-semibold text-ink">{p.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
