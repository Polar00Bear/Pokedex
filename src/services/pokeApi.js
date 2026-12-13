const BASE_URL = 'https://pokeapi.co/api/v2'
const CACHE = { next: { revalidate: 86400 } }

export async function getPokemons(limit = 20, offset = 0) {
  const res = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
    CACHE,
  )
  if (!res.ok) throw new Error('Error while loading Pokémon names')
  return res.json()
}

export async function getPokemon(idOrName) {
  const res = await fetch(`${BASE_URL}/pokemon/${idOrName}`, CACHE)
  if (!res.ok) throw new Error(`Pokémon "${idOrName}" not found`)
  return res.json()
}

export async function getPokemonList(limit = 100) {
  const { results } = await getPokemons(limit)
  const pokemons = await Promise.all(
    results.map((entry) => getPokemon(idFromUrl(entry.url))),
  )
  return pokemons.map(toClientPayload)
}

// The full API payload carries every game version of every move; the page only
// renders some fields, and shipping the rest made the HTML reach 33 MB.
function toClientPayload(pokemon) {
  return {
    id: pokemon.id,
    name: pokemon.name,
    sprites: {
      front_default: pokemon.sprites.front_default,
      other: {
        'official-artwork': {
          front_default: pokemon.sprites.other['official-artwork'].front_default,
        },
      },
    },
    types: pokemon.types,
    height: pokemon.height,
    weight: pokemon.weight,
    abilities: pokemon.abilities,
    stats: pokemon.stats,
    moves: pokemon.moves.map((m) => m.move.name).sort(),
  }
}

function idFromUrl(url) {
  const parts = url.split('/').filter(Boolean)
  return Number(parts[parts.length - 1])
}
