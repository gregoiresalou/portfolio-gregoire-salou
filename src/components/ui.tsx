import { Fragment, type ReactNode, type SVGProps } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const TOKEN = /(`[^`]+`|\*\*.+?\*\*|\[[^\]]+\]\([^)\s]+\))/g
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/

/**
 * Mise en forme légère des textes de portfolioData :
 * `code` → police monospace, **texte** → gras, [libellé](https://…) → lien externe.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((p, i) => {
        if (p.startsWith('`') && p.endsWith('`') && p.length > 1)
          return (
            <code key={i} className="rounded-md border border-line bg-subtle px-1.5 py-px font-mono text-[0.85em] text-ink">
              {p.slice(1, -1)}
            </code>
          )
        if (p.startsWith('**') && p.endsWith('**') && p.length > 4)
          return (
            <strong key={i} className="font-semibold text-ink">
              <RichText text={p.slice(2, -2)} />
            </strong>
          )
        const link = LINK.exec(p)
        if (link)
          return (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-0.5 font-semibold text-accent underline decoration-accent/30 underline-offset-2 transition hover:decoration-accent"
            >
              {link[1]}
              <ExternalLink className="h-3 w-3 shrink-0 self-center" aria-hidden />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          )
        return <Fragment key={i}>{p}</Fragment>
      })}
    </>
  )
}

/** Apparition « fade-up » subtile, une seule fois. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  )
}

export function SectionHeader({ index, eyebrow, title, children }: { index: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3">
        <span className="text-slate-400">{index} /</span> {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </Reveal>
  )
}

/** Logo LinkedIn (les logos de marques ne sont plus fournis par Lucide). */
export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}
