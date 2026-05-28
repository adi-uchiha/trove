<p align="center">
  <img src="docs/image.png" alt="Trove — Curated Open Source Gems" width="100%" />
</p>

<p align="center">
  <img src="public/logo.svg" alt="Trove Logo" height="48" />
</p>

<h1 align="center">Trove</h1>

<p align="center">
  <strong>A developer's curated library of open-source tools.</strong><br />
  1,200+ production-grade repositories across AI, web, infrastructure, and more.<br />
  Handpicked from real GitHub stars — by a developer, for developers.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/built%20with-Astro%20v6-FF5D01?style=flat-square&logo=astro" />
  <img src="https://img.shields.io/badge/styling-Tailwind%20CSS%20v4-06B6D4?style=flat-square&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/icons-Phosphor-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/entries-1%2C229%20repos-22C55E?style=flat-square" />
  <img src="https://img.shields.io/badge/license-MIT-gray?style=flat-square" />
</p>

---

## What is Trove?

**Trove** (from *treasure trove*) is a premium, statically-generated open source directory. Unlike generic alternative-listing sites, Trove is sourced entirely from a real developer's active GitHub stars — every entry is something that has been personally evaluated and bookmarked.

The result is a high-signal, noise-free catalog of developer building blocks spanning:

- **AI & Agents** — LLMs, RAG pipelines, agent frameworks
- **Frontend** — UI libraries, component systems, design tools
- **Backend & Infrastructure** — databases, self-hosted tools, API frameworks
- **DevTools** — CLIs, linters, formatters, productivity utilities
- **Learning** — curated lists, courses, primers

---

## Features

- ⚡ **Statically pre-rendered** — all 1,229 pages built at compile time via Astro. Zero DB latency.
- 🔍 **Client-side search & filtering** — instant fuzzy search, category filters, language filters, and sort controls, all with zero page reload.
- 📖 **Full README rendering** — each project detail page fetches and renders the real GitHub README from source, powered by [Marked.js](https://marked.js.org) for 100% GitHub Flavored Markdown support.
- 🌗 **Dark/Light mode** — system-default dark mode with localStorage persistence. No flash on load.
- 📱 **Responsive bento grid** — 4-column high-density layout on desktop, collapsing cleanly to 1-column on mobile.
- 🏷️ **Tech Stack & Category views** — browse by programming language or topic group.
- 🔗 **Direct GitHub metadata** — stars, forks, license, last commit, and age are pulled from source at build time.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Astro v6+](https://astro.build) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`) |
| UI Components | [React v19+](https://react.dev) (selective hydration) |
| Icons | [Phosphor Icons](https://phosphoricons.com) + [Lucide](https://lucide.dev) |
| Markdown | [Marked.js](https://marked.js.org) (client-side GFM parser) |
| Scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Analytics | [PostHog](https://posthog.com) (deferred via `requestIdleCallback`) |
| Data | Static `github_stars.json` — 1,229 entries, no runtime DB |

---

## Project Structure

```
trove/
├── public/
│   ├── logo.svg            # Trove brand mark
│   └── og-image.png        # Social preview image
├── src/
│   ├── data/
│   │   └── github_stars.json   # Primary repo database (1,229 entries)
│   ├── layouts/
│   │   └── Layout.astro        # Global shell: navbar, footer, theme
│   ├── pages/
│   │   ├── index.astro         # Homepage: search, filters, bento grid
│   │   └── gem/[slug].astro    # Detail page: README, metrics, similar projects
│   └── styles/
│       └── global.css          # Tailwind v4 theme tokens + base styles
└── docs/
    ├── SUPER-CONTEXT.md    # Architecture decisions & codebase rules
    ├── DESIGN.md           # Design system specification
    └── image.png           # OG preview image
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) `>= 1.0` (or Node.js `>= 18`)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/yourusername/trove.git
cd trove

# Install dependencies
bun install

# Start the dev server
bun run dev
```

The dev server runs at `http://localhost:4321`.

### Build for Production

```bash
bun run build
```

Astro pre-renders all 1,229 pages into the `dist/` directory. Deploy anywhere that serves static files (Vercel, Netlify, Cloudflare Pages, etc.).

---

## Data & Sourcing

All repository metadata lives in [`src/data/github_stars.json`](src/data/github_stars.json). Each entry follows this schema:

```json
{
  "name": "repo-name",
  "full_name": "owner/repo-name",
  "html_url": "https://github.com/owner/repo-name",
  "description": "Short description...",
  "language": "TypeScript",
  "topics": ["ai", "llm", "devtools"],
  "stars": 42000,
  "forks": 1200,
  "license": "MIT",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2026-05-01T00:00:00Z"
}
```

**No runtime API calls.** The data is frozen at build time, keeping every page instant and rate-limit-free.

---

## Design Philosophy

> **High-density. Signal over noise. Developers first.**

Trove draws structural inspiration from [OpenAlternative](https://github.com/piotrkulpinski/openalternative) but expands the scope beyond SaaS replacements to cover the full breadth of the developer toolkit. The visual system is a **compact bento grid** aesthetic: dark-first, monospace-accented, with tight spacing and clear typographic hierarchy.

Design tokens, component specs, and layout rules are documented in [`docs/DESIGN.md`](docs/DESIGN.md).

---

## License

MIT — see [LICENSE](LICENSE) for details.

---

<p align="center">
  Made with ☕ by <a href="https://adixcode.com">@adixcode</a>
</p>
