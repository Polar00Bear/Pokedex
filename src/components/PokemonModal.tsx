import { useEffect, useRef } from 'react'
import { capitalize } from '../utils/capitalize'
import { TYPE_COLORS } from '../data/types'
import type { Pokemon } from '../services/pokeApi'
import type { CSSProperties } from 'react'

const STAT_COLORS: Record<string, string> = {
  hp: '#ff5959',
  attack: '#f08030',
  defense: '#f8d030',
  'special-attack': '#6890f0',
  'special-defense': '#78c850',
  speed: '#f85888',
}

const STAT_LABELS: Record<string, string> = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Atq. Spé.',
  'special-defense': 'Déf. Spé.',
  speed: 'Vitesse',
}

type PokemonModalProps = {
  pokemon: Pokemon
  onClose: () => void
}

export default function PokemonModal({ pokemon, onClose }: PokemonModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const primaryType = pokemon.types[0].type.name
  const sprite =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default ||
    ''

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-100 overflow-y-auto bg-black/60 p-4 sm:p-6"
      onClick={onClose}
    >
      <div className="flex min-h-full items-start justify-center py-4 sm:py-8">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pokemon-modal-title"
          className="card-gradient relative my-auto flex w-full max-w-[440px] flex-col items-center gap-3 rounded-[20px] border-2 border-(--card-border) p-6 text-center shadow-[0_12px_40px_var(--modal-shade)] sm:p-8"
          style={{ '--card-color': TYPE_COLORS[primaryType] } as CSSProperties}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            ref={closeRef}
            type="button"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/35 text-xl leading-none text-white transition-colors duration-200 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={onClose}
            aria-label="Fermer la fiche"
          >
            ×
          </button>

          <img
            src={sprite}
            alt={`Illustration de ${capitalize(pokemon.name)}`}
            width="192"
            height="192"
            className="h-48 w-48 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
          />
          <p className="text-sm opacity-80">
            # {String(pokemon.id).padStart(3, '0')}
          </p>
          <h2 id="pokemon-modal-title" className="my-1 text-2xl font-bold capitalize">
            {capitalize(pokemon.name)}
          </h2>

          <div className="flex flex-wrap justify-center gap-1.5">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="rounded-full bg-(--type) px-2.5 py-0.5 text-xs capitalize text-white"
                style={{ '--type': TYPE_COLORS[t.type.name] } as CSSProperties}
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="my-5 flex justify-center gap-8">
            <div>
              <p className="text-xl font-semibold">{pokemon.height / 10} m</p>
              <span className="text-xs uppercase tracking-wider opacity-70">Taille</span>
            </div>
            <div>
              <p className="text-xl font-semibold">{pokemon.weight / 10} kg</p>
              <span className="text-xs uppercase tracking-wider opacity-70">Poids</span>
            </div>
          </div>

          <h3 className="mt-3 text-sm uppercase tracking-wider">Talents</h3>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {pokemon.abilities.map((a) => (
              <span
                key={a.ability.name}
                className="rounded-full border border-(--card-color) bg-[color-mix(in_srgb,var(--card-color)_12%,transparent)] px-2.5 py-0.5 text-xs capitalize text-(--text)"
              >
                {a.ability.name.replaceAll('-', ' ')}
              </span>
            ))}
          </div>

          <h3 className="mt-3 text-sm uppercase tracking-wider">Statistiques</h3>
          <div className="mt-2 flex w-full max-w-[320px] flex-col gap-1.5">
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="flex items-center gap-2 text-xs">
                <span className="w-[5.5rem] shrink-0 text-left text-[11px] sm:w-24 sm:text-xs">
                  {STAT_LABELS[s.stat.name] ?? s.stat.name.replaceAll('-', ' ')}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/20">
                  <div
                    className="h-full rounded-full bg-(--stat-color) shadow-[0_0_8px_var(--stat-color)]"
                    style={
                      {
                        '--stat-color': STAT_COLORS[s.stat.name],
                        width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
                      } as CSSProperties
                    }
                  />
                </div>
                <span className="w-8 shrink-0 text-right font-semibold">{s.base_stat}</span>
              </div>
            ))}
          </div>

          <h3 className="mt-3 text-sm uppercase tracking-wider">Capacités</h3>
          <div className="mt-2 flex max-h-[180px] w-full max-w-[340px] flex-wrap justify-center gap-1.5 overflow-y-auto">
            {pokemon.moves.map((move) => (
              <span
                key={move}
                className="rounded-full border border-(--card-color) bg-[color-mix(in_srgb,var(--card-color)_20%,transparent)] px-2.5 py-0.5 text-xs capitalize text-(--text)"
              >
                {move.replaceAll('-', ' ')}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
