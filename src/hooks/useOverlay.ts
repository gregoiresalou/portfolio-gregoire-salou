import { useEffect, useRef } from 'react'

/** Bloque le scroll de la page et gère les raccourcis clavier tant qu'un overlay est ouvert. */
export function useOverlay(open: boolean, keys: Record<string, () => void>) {
  const keysRef = useRef(keys)
  keysRef.current = keys

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      const fn = keysRef.current[e.key]
      if (fn) {
        e.preventDefault()
        fn()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
}
