# Pokédex — Next.js

A small Pokédex built with Next.js (App Router) and TypeScript that lists the first 100 Pokémon, lets you search them by name, and shows a detailed profile when a card is clicked.

## Features

- **Server-rendered Pokémon grid** — the first 100 Pokémon are fetched and rendered on the server, then cached for a day (ISR). The browser receives a complete HTML page instead of firing 101 API requests.
- **Responsive grid** — cards adapt automatically to the screen width (no media queries needed).
- **Live search bar** — filter by name or by number (`25`, `#025`), accent- and case-insensitive, with a live result count, a clear button and the `Escape` shortcut. The bar stays visible while you scroll.
- **Type-based colors** — each card background is a gradient built from the Pokémon's primary type (fire, water, grass, poison, electric, and all official types), reused for the modal and for tinted ability/move badges.
- **Hover effects** — cards lift up with a subtle shadow, a glowing type-colored border, and a diagonal "shine" sweep.
- **Detailed modal view** — click any card to open a profile with the **high-resolution official artwork**, id, name, type badges, **height** and **weight** (converted from decimeters/hectograms to meters/kilograms), **abilities**, full **combat stats** (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed) shown as color-coded glowing bars, and the complete sorted list of **moves**.
- **Dark / light theme** — `next-themes` follows the system preference (`prefers-color-scheme`) on first load, remembers the manual choice in `localStorage`, and switches the `.dark` class through CSS variables. Dark mode uses a true-black background with subtly outlined cards.
- **Discreet footer & branded title** — a "Pokédex" title using the Bangers retro font (self-hosted through `next/font`) with Pokéball-red coloring.

## Tech Stack

| Technology | Used for |
|---|---|
| [Next.js 16](https://nextjs.org) | App Router, Server Components, data caching / ISR |
| [React 19](https://react.dev) | UI components, `useState` for search and modal state |
| [PokeAPI](https://pokeapi.co/) | Pokémon data (sprite, types, stats, abilities, moves) |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark / light theme without flash or hydration mismatch |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling (v4, via the PostCSS plugin) |
| [ESLint](https://eslint.org) | Code linting (`eslint-config-next`) |

## Getting Started

```bash
# 1. Clone the repository
git clone git@github.com:Polar00Bear/Pokedex.git
cd Pokedex

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open http://localhost:3000 in the browser.

### Available scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build (prerenders `/` with a 1-day revalidation) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind setup, theme variables (light/dark), custom utilities
│   ├── layout.tsx         # Root layout: metadata, fonts, theme provider, page wrapper
│   ├── page.tsx           # Server Component: fetches the 100 Pokémon, renders the shell
│   └── error.tsx          # Error boundary with a retry button
├── components/
│   ├── PokemonBrowser.tsx # Client component: search term, grid, selected Pokémon
│   ├── PokemonCard.tsx    # Single card: sprite, id, name, type badges, click handler
│   ├── PokemonModal.tsx   # Detailed profile shown above the grid
│   ├── SearchBar.tsx      # Search input, reports its value on every change
│   └── ThemeToggle.tsx    # Dark/light toggle button
├── data/
│   └── types.ts           # Official type→color mapping (drives card/modal gradients & badges)
├── services/
│   └── pokeApi.ts         # All PokeAPI fetch helpers + cache policy
└── utils/
    ├── capitalize.ts      # Capitalizes strings ("bulbasaur" → "Bulbasaur")
    └── normalize.ts       # Lowercases and strips accents for the search
```

## How the data flows

1. `src/app/page.tsx` is a Server Component (and the page is revalidated every 24 h): `getPokemonList(100)` loads the list, then fetches the 100 details in parallel. Requests are cached by Next.js.
2. `getPokemonList` trims each payload to the fields the UI renders — the full move list carries every game version and would bloat the page.
3. `PokemonBrowser` is the only client component: it owns the search term and the selected Pokémon, filters the server-provided list in memory (name or number, accents ignored), and renders `PokemonModal` when a card is clicked or activated with the keyboard.
4. `PokemonCard` and `PokemonModal` are pure presentational components: no fetching, no state.
5. `ThemeToggle` uses `next-themes` to flip the `dark` class on `<html>`; CSS variables in `globals.css` do the rest.

## API Reference

This project consumes the public **[PokeAPI v2](https://pokeapi.co/api/v2/)**. All requests are wrapped in [`src/services/pokeApi.ts`](./src/services/pokeApi.ts):

| Endpoint | Helper | Used for |
|---|---|---|
| `GET /pokemon?limit={n}&offset={o}` | `getPokemons()` | Pokémon list (id/reference only) |
| `GET /pokemon/{id}` | `getPokemon()` | Full Pokémon details: sprite, id, name, types, height, weight, abilities, stats, moves |
| — | `getPokemonList()` | The 100 Pokémon the page needs, trimmed for the client |

**Note:** the PokeAPI terms of service require you to acknowledge the API — the project already credits the author in the footer.

## Deployment

Because the page is rendered and cached on the server, the project needs a Node.js runtime: [Vercel](https://vercel.com) (free tier) or any Node host. `next build && next start` is enough; a static export (`output: 'export'`) would disable the server-side data cache.

## Built as a learning project

This repo is a teaching exercise: Server vs Client Components (`'use client'` boundary), server-side data fetching with `next: { revalidate }`, component state lifting (`PokemonBrowser`), conditional rendering, and theming with CSS custom properties. It started as a Vite + React app and was migrated to the App Router (TypeScript).

## License

This is a learning project; feel free to fork it. Pokémon is a trademark of Nintendo / Game Freak / The Pokémon Company — this project is not affiliated with or endorsed by them.
