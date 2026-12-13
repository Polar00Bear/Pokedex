'use client'

import { useState } from 'react'
import PokemonCard from './PokemonCard'
import PokemonModal from './PokemonModal'
import SearchBar from './SearchBar'

export default function PokemonBrowser({ pokemons }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPokemon, setSelectedPokemon] = useState(null)

  const filtered = pokemons.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <>
      <SearchBar onSearch={setSearchTerm} />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        {filtered.length === 0 ? (
          <p className="col-span-full text-center italic text-(--muted)">
            Aucun pokémon trouvé
          </p>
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
