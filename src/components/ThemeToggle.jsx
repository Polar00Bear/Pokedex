'use client'

import { useTheme } from 'next-themes'

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      className="h-9 w-9 cursor-pointer rounded-full bg-(--toggle-bg) text-lg leading-none transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-(--toggle-bg-hover)"
      aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      {dark ? '☀️' : '🌙'}
    </button>
  )
}
