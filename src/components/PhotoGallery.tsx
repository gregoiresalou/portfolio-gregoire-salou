import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import type { GalleryPhoto } from '../data/portfolioData'
import { useOverlay } from '../hooks/useOverlay'

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const [dir, setDir] = useState(0)

  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (d: number) => {
      setDir(d)
      setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length))
    },
    [photos.length],
  )

  useOverlay(index !== null, { Escape: close, ArrowRight: () => step(1), ArrowLeft: () => step(-1) })

  const current = index === null ? null : photos[index]

  return (
    <>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <figure key={p.src}>
            <button
              type="button"
              onClick={() => {
                setDir(0)
                setIndex(i)
              }}
              className="group relative block aspect-square w-full overflow-hidden rounded-xl border border-line bg-subtle-2"
              aria-label={`Agrandir la photo : ${p.caption}`}
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-2.5 bottom-2.5 grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-slate-900 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="mt-2 text-xs leading-snug text-muted">{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      {createPortal(
      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Galerie photo"
          >
            <button
              type="button"
              onClick={close}
              autoFocus
              className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Fermer la galerie"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.caption}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60, scale: dir === 0 ? 0.94 : 1 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) step(1)
                    else if (info.offset.x > 60) step(-1)
                  }}
                  className="max-h-[75vh] max-w-full cursor-grab rounded-xl object-contain shadow-2xl active:cursor-grabbing"
                />
              </AnimatePresence>
            </div>

            <div className="mt-4 flex w-full max-w-5xl items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => step(-1)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Photo précédente"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="text-center text-sm text-white/90">
                {current.caption}
                <span className="ml-2 font-mono text-xs text-white/50">
                  {index! + 1}/{photos.length}
                </span>
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Photo suivante"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
