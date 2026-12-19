import { capitalize } from '../utils/capitalize'
import { TYPE_COLORS } from '../data/types'
import type { Pokemon } from '../services/pokeApi'
import type { CSSProperties } from 'react'

type PokemonCardProps = {
  pokemon: Pokemon
  onSelect: (pokemon: Pokemon) => void
}

export default function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
  const primaryType = pokemon.types[0].type.name
  const sprite =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default ||
    ''

  return (
    <button
      type="button"
      className="card-gradient relative cursor-pointer overflow-hidden rounded-2xl border-2 border-(--card-border) p-4 text-center shadow-[0_4px_12px_var(--card-shade)] transition-[transform,box-shadow,border-color] duration-300 before:pointer-events-none before:absolute before:left-0 before:top-0 before:h-full before:w-[45%] before:rotate-10 before:translate-x-[-115%] before:bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.4),transparent)] before:transition-transform before:duration-600 hover:-translate-y-1 hover:border-(--card-color) hover:shadow-[0_10px_24px_var(--card-shade-hover)] hover:card-gradient-hover hover:before:translate-x-[300%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--poke-red)"
      style={{ '--card-color': TYPE_COLORS[primaryType] } as CSSProperties}
      onClick={() => onSelect(pokemon)}
      aria-label={`Voir la fiche de ${capitalize(pokemon.name)}`}
    >
      <img
        src={sprite}
        alt=""
        loading="lazy"
        width="128"
        height="128"
        className="mx-auto h-32 w-32 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
      />
      <span className="mt-2 block text-xs opacity-70">
        # {String(pokemon.id).padStart(3, '0')}
      </span>
      <span className="my-1.5 block text-xl font-bold capitalize">
        {capitalize(pokemon.name)}
      </span>
      <span className="flex flex-wrap justify-center gap-1.5">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className="rounded-full bg-(--type) px-2.5 py-0.5 text-xs capitalize text-white"
            style={{ '--type': TYPE_COLORS[t.type.name] } as CSSProperties}
          >
            {t.type.name}
          </span>
        ))}
      </span>
    </button>
  )
}
