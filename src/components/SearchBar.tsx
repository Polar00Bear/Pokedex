'use client'

type SearchBarProps = {
  value: string
  onSearch: (value: string) => void
  resultCount: number
  total: number
}

export default function SearchBar({ value, onSearch, resultCount, total }: SearchBarProps) {
  return (
    <div className="sticky top-0 z-20 -mx-4 mb-6 bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] px-4 py-3 backdrop-blur-md">
      <div className="relative max-w-[420px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-(--muted)"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4 4" strokeLinecap="round" />
        </svg>

        <input
          type="search"
          className="w-full rounded-full border-2 border-(--border) bg-(--panel) py-2.5 pl-11 pr-11 text-(--text) outline-none transition-colors duration-200 [&::-webkit-search-cancel-button]:appearance-none focus:border-(--poke-red)"
          placeholder="Rechercher un nom ou un n° (25)..."
          aria-label="Rechercher un Pokémon par nom ou par numéro"
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onSearch('')
          }}
        />

        {value && (
          <button
            type="button"
            className="absolute right-3 top-1/2 h-6 w-6 -translate-y-1/2 cursor-pointer rounded-full bg-black/10 text-(--text) leading-none transition-colors hover:bg-black/20"
            aria-label="Effacer la recherche"
            onClick={() => onSearch('')}
          >
            ×
          </button>
        )}
      </div>

      <p
        aria-live="polite"
        className="mt-2 text-xs uppercase tracking-wider text-(--muted)"
      >
        {value
          ? `${resultCount} résultat${resultCount > 1 ? 's' : ''} sur ${total} Pokémon`
          : `${total} Pokémon`}
      </p>
    </div>
  )
}
