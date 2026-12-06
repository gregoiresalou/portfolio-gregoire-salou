import { Briefcase, Calendar, Clock, Globe2, HeartHandshake, MapPin, Sparkles, Wrench } from 'lucide-react'
import { experiences, volunteering } from '../data/portfolioData'
import PhotoGallery from './PhotoGallery'
import { Reveal, RichText, Section, SectionHeader } from './ui'

export default function ExperienceSection() {
  return (
    <Section id="experiences" className="border-t border-line">
      <SectionHeader index="03" eyebrow="Expériences" title="Expériences professionnelles">
        Stages en entreprise, mission technique à l'international et engagement bénévole : missions réalisées et outils utilisés.
      </SectionHeader>

      <ol className="relative">
        <span aria-hidden className="absolute top-2 bottom-2 left-[19px] w-px bg-line sm:left-[23px]" />
        {experiences.map((e) => {
          const international = !!e.gallery
          const Icon = international ? Globe2 : Briefcase
          return (
            <li key={e.id} className="relative pb-8 pl-14 last:pb-0 sm:pl-20">
              <span
                className={`absolute top-5 left-0 z-10 grid h-10 w-10 place-items-center rounded-xl bg-surface ring-1 sm:h-12 sm:w-12 ${
                  international ? 'text-success ring-emerald-500/30' : 'text-accent ring-accent/30'
                }`}
              >
                <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              </span>
              <Reveal>
                <article className="card p-5 hover:border-line-strong sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ring-1 ${
                        international
                          ? 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400'
                          : 'bg-accent/10 text-accent ring-accent/25'
                      }`}
                    >
                      {e.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {e.dates}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-ink">
                    {e.title === 'Stage' ? `Stage — ${e.organization}` : e.title}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    {e.title !== 'Stage' && <span className="font-medium text-ink/80">{e.organization}</span>}
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {e.place}
                    </span>
                  </p>

                  {e.summary && <p className="mt-3 text-sm leading-relaxed text-muted">{e.summary}</p>}

                  <div className={`mt-4 grid gap-4 ${e.tools.length ? 'lg:grid-cols-[1fr_auto]' : ''}`}>
                    <div>
                      <p className="mb-2 text-xs font-semibold tracking-wide text-ink uppercase">Missions</p>
                      <ul className="space-y-1.5">
                        {e.missions.map((m, i) => (
                          <li key={i} className="relative pl-4 text-sm leading-relaxed text-muted">
                            <span className="absolute top-[0.6rem] left-0 h-1.5 w-1.5 rounded-full bg-accent" />
                            <RichText text={m} />
                          </li>
                        ))}
                      </ul>
                    </div>
                    {e.tools.length > 0 && (
                      <div className="lg:w-64">
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink uppercase">
                          <Wrench className="h-3.5 w-3.5" /> Outils
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {e.tools.map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {e.gallery && <PhotoGallery photos={e.gallery} />}
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>

      {/* Engagement bénévole */}
      <div className="mt-16">
        <Reveal>
          <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-ink">
            <HeartHandshake className="h-4 w-4 text-success" /> Engagement bénévole
          </h3>
        </Reveal>
        <Reveal>
          <article className="card overflow-hidden hover:border-line-strong">
            <div className="border-b border-line bg-emerald-500/[0.06] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.7rem] font-semibold text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-400">
                  Bénévolat
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Calendar className="h-3.5 w-3.5" />
                  {volunteering.dates}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {volunteering.duration}
                </span>
              </div>
              <h4 className="mt-3 text-lg font-semibold text-ink">
                {volunteering.title} <span className="text-muted">—</span> {volunteering.organization}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">{volunteering.context}</p>
            </div>

            <ol className="grid gap-px bg-line md:grid-cols-3">
              {volunteering.missions.map((m, i) => (
                <li key={m.title} className="bg-surface p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-500/10 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {i + 1}
                    </span>
                    <span className="font-mono text-xs text-muted">{m.meta}</span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink">{m.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
                </li>
              ))}
            </ol>

            <div className="border-t border-line p-5 sm:px-6">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Compétences transversales mobilisées
              </p>
              <div className="flex flex-wrap gap-1.5">
                {volunteering.skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}
