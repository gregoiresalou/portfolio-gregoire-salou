import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

/** Thème sombre par défaut, persistant dans localStorage. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#090D16' : '#F8FAFC')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { theme, toggle }
}
