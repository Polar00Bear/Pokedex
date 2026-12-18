import PokemonBrowser from '../components/PokemonBrowser'
import ThemeToggle from '../components/ThemeToggle'
import { getPokemonList } from '../services/pokeApi'

export const revalidate = 86400

export default async function Home() {
  const pokemons = await getPokemonList(100)

  return (
    <section>
      <header className="mb-2 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-bangers text-5xl leading-none tracking-[3px] [text-shadow:3px_3px_0_rgba(0,0,0,0.2)]">
            <span className="text-(--poke-red)">Poké</span>
            <span className="text-(--poke-dark)">dex</span>
          </h1>
          <p className="mt-2 text-sm text-(--muted)">
            Les 100 premiers Pokémon, en un coup d’œil.
          </p>
        </div>

        <ThemeToggle />
      </header>

      <PokemonBrowser pokemons={pokemons} />

      <footer className="mt-8 text-center">
        <p className="text-sm text-(--muted)">H.S © 2026</p>
      </footer>
    </section>
  )
}
