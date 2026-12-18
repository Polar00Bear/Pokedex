'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'

const emptySubscribe = () => () => {}

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const dark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      className="h-9 w-9 cursor-pointer rounded-full bg-(--toggle-bg) text-lg leading-none transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-(--toggle-bg-hover)"
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-pressed={dark}
    >
      <span aria-hidden="true">{mounted ? (dark ? '☀️' : '🌙') : '·'}</span>
    </button>
  )
}
