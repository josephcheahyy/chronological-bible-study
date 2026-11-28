# Chronos Scripture — Chronological Bible Study Atlas ("0 to Hero")

An interactive web application designed to help beginners understand the entire Bible in **strict chronological order**—from Creation to Revelation—resolving confusion around canonical book order vs. historical sequence, character first appearances, biblical geography, and archaeological context.

## Features

- **0-to-Hero Guided Roadmap (`/`)**: Visual 14-era progression (including the *400 Silent Years* intertestamental bridge), world-history context, completion tracking, and an interactive *"Why isn't the Bible in chronological order?"* explainer.
- **Interactive Chronological Timeline (`/timeline`)**: Scrubbable 14-era ribbon, filters by Testament/Era/Character/Book/Track, parallel-track lanes (Job in Patriarchs, Psalms/Wisdom in United Monarchy, Prophets inside 2 Kings/Ezra, 4 parallel Gospels, Epistles interleaved inside Acts), and a rich slide-over Event Drawer with live World English Bible (`bible-api.com`) reading, scholarly date debates, archaeology notes, mini-map, and personal notes.
- **Character First-Appearance Explorer (`/characters`)**: Chronological ordering (`#1 Adam` onward), lineage links, and a live **"Who Lived at the Same Time?"** overlap indicator.
- **Interactive Biblical Atlas (`/map`)**: Full-screen Leaflet map with zero-API-key ESRI basemaps (Physical Terrain, Topo Atlas, Satellite), 31 real-coordinate ancient sites, and 5 toggleable numbered Journey routes (Abraham, Exodus, Exile/Return, Jesus, Paul).
- **Canonical vs. Chronological 66-Book Mapper (`/books`)**: Toggle all 66 books between Standard Bible Order and Chronological Order with shift badges, multi-era highlights, and rationale notes.

## Tech Stack

- **Framework**: Vite + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (Warm Parchment light mode & Deep Stone dark mode)
- **Maps**: Leaflet + React-Leaflet (ESRI free basemap tiles — no API key required)
- **Icons**: Lucide React
- **Scripture API**: Public-domain World English Bible via `https://bible-api.com/` with local caching and offline fallback summaries
- **Persistence**: LocalStorage behind an async `IStudyStorage` contract (`src/services/storage.ts`) ready to swap to SQLite or Supabase

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite local development server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run build` | Typecheck and build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run security:scan` | Scan source files for accidental secrets or local PII |

## Environment & Security

This project runs locally with **no API keys required**. If you later integrate external services (e.g., Supabase or paid Bible APIs), place keys in `.env.local` (which is gitignored)—see `.env.example` for placeholder names.

A local pre-commit secret guard (`.githooks/pre-commit`) is included to prevent committing `.env*` files, private keys, or API tokens. Enable it after cloning:

```bash
git config core.hooksPath .githooks
```
