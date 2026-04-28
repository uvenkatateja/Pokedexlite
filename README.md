# 🎮 Pokédex Lite

A modern, production-quality Pokédex web application built with **Next.js 16**, **TypeScript**, and **TailwindCSS v4**. Browse 1010+ Pokémon, search by name, filter by type, mark favourites, and view detailed stats — all with a premium dark-mode UI and smooth animations.

## 🚀 Live Demo

[**View Live Demo →**](#) *(Add your Vercel URL here after deploying)*

---

## ✨ Features

### Mandatory ✅

| Feature | Implementation |
|---|---|
| **Data Fetching** | PokéAPI with `fetch` + `next: { revalidate: 3600 }` (ISR); loading skeletons + error boundary |
| **Responsive Grid** | 2 → 6 columns via Tailwind breakpoints (mobile, tablet, desktop) |
| **Search** | Debounced (300 ms) name search via `FilterContext`; clear button |
| **Type Filtering** | Multi-select from all 18 types; intersection logic for multi-type filter |
| **Pagination** | Server-side for the full list; client-side for filtered results; first/prev/next/last controls |
| **Favourites** | `useLocalStorage` hook persists to `localStorage`; survives full refresh |
| **Detail View** | Bottom-sheet modal (tap card) **and** dedicated SSR page at `/pokemon/[name]` |
| **Responsive UI** | Tested on 375 px → 1920 px; mobile-first CSS |

### Bonus ✅

| Feature | Implementation |
|---|---|
| **Animations** | Framer Motion transitions + Custom GPU-accelerated **Type-Specific Particle Auras** on card hover (e.g., electric sparks, fire embers) |
| **SSR / ISR** | `/pokemon/[name]` pre-renders first 151 at build time via `generateStaticParams`; remaining via ISR |
| **SEO** | `generateMetadata` per Pokémon page; Open Graph image using official artwork |

---

## 🛠️ Tech Stack

| Technology | Version | Why |
|---|---|---|
| **Next.js** | 16 | App Router, SSR/ISR, Image optimisation, font subsetting |
| **TypeScript** | 5 | Strict type safety across the entire codebase |
| **TailwindCSS** | 4 | Utility-first CSS; zero runtime overhead |
| **Framer Motion** | 12 | Declarative, performant animations |
| **Lucide React** | latest | Consistent, tree-shakeable icon set |
| **PokéAPI** | v2 | Free, comprehensive, no API key required |

---

## 📦 Local Setup

### Prerequisites

- **Node.js ≥ 18**
- **npm** (or yarn / pnpm)

### Steps

```bash
# 1. Clone
git clone <your-repo-url>
cd pokedex-lite

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

> **No environment variables required.** The app uses the public PokéAPI — no API key needed.

---

## 📁 Project Structure

```
pokedex-lite/
├── app/
│   ├── page.tsx                  # Home — list, search, filter, pagination
│   ├── layout.tsx                # Root layout + providers + Navbar
│   ├── globals.css               # Design system: tokens, animations, utilities
│   ├── error.tsx                 # Global error boundary
│   ├── not-found.tsx             # 404 page
│   ├── loading.tsx               # Suspense fallback
│   ├── favorites/
│   │   └── page.tsx              # Saved favourites page
│   └── pokemon/
│       └── [name]/
│           └── page.tsx          # SSR/ISR Pokémon detail page
├── components/ui/
│   ├── Navbar.tsx                # Frosted-glass nav with animated logo
│   ├── PokemonCard.tsx           # Card with type glow, favourite heart
│   ├── PokemonGrid.tsx           # Responsive grid + empty state
│   ├── PokemonDetailModal.tsx    # Bottom-sheet detail modal
│   ├── SearchBar.tsx             # Debounced search with focus glow
│   ├── TypeFilter.tsx            # Type pill multi-select
│   ├── Pagination.tsx            # First/prev/pages/next/last
│   ├── LoadingSpinner.tsx        # Shimmer skeleton cards
│   └── ErrorMessage.tsx         # Error state UI
├── context/
│   ├── FavoritesContext.tsx      # Global favourites state
│   └── FilterContext.tsx         # Global search + type filter state
├── hooks/
│   ├── usePokemonList.ts         # Paginated list fetcher
│   ├── usePokemonDetail.ts       # Single Pokémon + species fetcher
│   ├── useFavorites.ts           # Favourites context consumer
│   └── useLocalStorage.ts        # SSR-safe localStorage sync
├── lib/
│   ├── api.ts                    # All PokéAPI fetch functions
│   ├── constants.ts              # ITEMS_PER_PAGE, TOTAL_POKEMON, type list
│   └── utils.ts                  # cn(), TYPE_COLORS, formatters, stat colours
└── types/
    └── pokemon.ts                # All TypeScript interfaces
```

---

## 🚧 Challenges & Solutions

### 1 — Multi-type filtering
**Problem:** PokéAPI has no endpoint that accepts multiple types.  
**Solution:** Fetch each type separately, then compute the **intersection** — only Pokémon present in every type response are shown.

### 2 — Pagination mode switching
**Problem:** The full list is paginated server-side; filtered results can't be.  
**Solution:** When types are selected, fetch all matching Pokémon (capped at 100) and paginate them client-side. When no filter is active, use server-side offset pagination.

### 3 — Favourites on SSR
**Problem:** `localStorage` isn't available on the server; reading it causes hydration mismatches.  
**Solution:** `useLocalStorage` hook initialises from `localStorage` only inside a `useEffect`, defaulting to `[]` on the server.

### 4 — Modal + dedicated detail page
**Problem:** Assignment requires both a modal (UX) and a closeable detail view; SEO also benefits from a real page.  
**Solution:** Cards open a **bottom-sheet modal** for speed; the `/pokemon/[name]` route is a full SSR page with `generateMetadata` for Open Graph — the same data-fetch functions are reused in both.

---

## 📄 License

MIT — open source and free to use.

---

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) — free, comprehensive Pokémon data
- [Vercel](https://vercel.com/) — Next.js hosting

---

*Built with ❤️ as part of a Frontend Developer assignment.*
