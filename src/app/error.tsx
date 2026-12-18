'use client'

export default function Error({
  reset,
}: {
  reset: () => void
}) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-2xl font-bold">Impossible de charger le Pokédex</h1>
      <p className="mt-2 text-sm text-(--muted)">
        La PokeAPI ne répond pas pour le moment.
      </p>
      <button
        type="button"
        className="mt-6 cursor-pointer rounded-full bg-(--poke-red) px-5 py-2 text-white transition-opacity hover:opacity-85"
        onClick={reset}
      >
        Réessayer
      </button>
    </section>
  )
}
