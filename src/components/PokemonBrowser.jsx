'use client'

import { useState } from 'react'
import PokemonCard from './PokemonCard'
import PokemonModal from './PokemonModal'
import SearchBar from './SearchBar'
import { normalize } from '../utils/normalize'

export default function PokemonBrowser({ pokemons }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPokemon, setSelectedPokemon] = useState(null)

  const query = normalize(searchTerm.trim().replace(/^#/, ''))
  const filtered = query
    ? pokemons.filter(
        (p) =>
          String(p.id) === query || normalize(p.name).includes(query),
      )
    : pokemons

  return (
    <>
      <SearchBar
        value={searchTerm}
        onSearch={setSearchTerm}
        resultCount={filtered.length}
        total={pokemons.length}
      />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-2xl border-2 border-dashed border-(--border) px-6 py-12 text-center">
            <p className="font-semibold">
              Aucun Pokémon ne correspond à «&nbsp;{searchTerm}&nbsp;»
            </p>
            <p className="mt-1 text-sm text-(--muted)">
              Essaie un autre nom, ou un numéro entre 1 et 100.
            </p>
            <button
              type="button"
              className="mt-4 cursor-pointer rounded-full bg-(--poke-red) px-4 py-2 text-sm text-white transition-opacity hover:opacity-85"
              onClick={() => setSearchTerm('')}
            >
              Effacer la recherche
            </button>
          </div>
        ) : (
          filtered.map((p) => (
            <PokemonCard key={p.name} pokemon={p} onSelect={setSelectedPokemon} />
          ))
        )}
      </div>

      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </>
  )
}
