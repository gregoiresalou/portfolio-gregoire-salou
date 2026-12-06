import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, projectsIntro } from '../data/portfolioData'
import NetworkDiagram from './NetworkDiagram'
import ProjectModal from './ProjectModal'
import { Reveal, Section, SectionHeader } from './ui'

export default function ProjectsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <Section id="projets" className="border-t border-line bg-surface/40">
      <SectionHeader index="02" eyebrow="Projets & Lab" title="Laboratoire technique">
        {projectsIntro}
      </SectionHeader>

      <Reveal>
        <NetworkDiagram />
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06}>
            <article className="card card-hover flex h-full flex-col p-6">
              <p className="font-mono text-xs font-medium text-accent">Projet {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-accent hover:text-accent-strong"
              >
                Voir les détails techniques
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      <ProjectModal project={openIndex === null ? null : projects[openIndex]} index={openIndex ?? 0} onClose={() => setOpenIndex(null)} />
    </Section>
  )
}
