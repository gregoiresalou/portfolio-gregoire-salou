import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Project } from '../data/portfolioData'
import { useOverlay } from '../hooks/useOverlay'
import { RichText } from './ui'

export default function ProjectModal({ project, index, onClose }: { project: Project | null; index: number; onClose: () => void }) {
  useOverlay(!!project, { Escape: onClose })

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line p-6">
              <div>
                <p className="font-mono text-xs font-medium text-accent">Projet {String(index + 1).padStart(2, '0')}</p>
                <h3 id="project-modal-title" className="mt-1 text-xl font-semibold text-ink">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:bg-subtle-2 hover:text-ink"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                {project.details.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className="rounded-xl border border-line bg-subtle p-4"
                  >
                    {d.heading && <p className="mb-1.5 text-sm font-semibold text-ink">{d.heading}</p>}
                    <p className="text-sm leading-relaxed text-muted">
                      <RichText text={d.text} />
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
