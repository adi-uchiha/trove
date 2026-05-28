# ⚡ Trove: Astro-Native Curated Directory System Architecture Manual

This document serves as the definitive **Super Context** for the Trove directory project. It outlines the core ideology, brand semantics, architectural rules, tech stack setup, and guidelines for adding features to the codebase. Any developer or AI agent working on this repository must read and strictly adhere to these rules.

---

## 🏛️ 1. Concept & Brand Identity

### A. Name & Meaning
* **Name:** **Trove**
* **Origin/Meaning:** Derived from "treasure trove"—a collection of valuable things found or stored. In the developer ecosystem, it represents a curated vault of high-signal, developer-verified open-source projects, libraries, and frameworks.
* **Concept:** Instead of a generic "alternatives directory" (like OpenAlternative) or a raw, unorganized Markdown list, Trove is a premium, searchable, and filterable directory of production-grade developer building blocks, curated directly from a real developer's active GitHub stars (1,200+ repos).

### B. Brand Messaging
* **Subtitle:** *A developer's curated library of open-source tools*
* **Description:** *A growing collection of high-quality open-source repos across AI, web, infrastructure, and more. Handpicked by a developer, for developers.*

### C. References & Inspiration
* **OpenAlternative (https://github.com/piotrkulpinski/openalternative):** We take structural inspiration from the clean, grid-based directory structure of OpenAlternative, but expand beyond "SaaS replacements" to index pure developer libraries, utilities, learning primers, and AI agent frameworks.

---

## ⚙️ 2. Core Tech Stack (Modern Astro Directory Engine)

The architecture is built for maximum speed, SEO indexing, and minimal client-side JavaScript execution:

1. **Framework: Astro (v6+)**
   * Uses Astro's server-first component model to pre-render the entire repository database at build-time.
   * Leverages Content Collections or static JSON builds to serve 1,228+ entries with zero database latency.
2. **UI Integration: React (v19+)**
   * Hydrated selectively using Astro's `client:visible` or `client:idle` directives.
   * Utilized specifically for interactive parts like client-side search, categories filtering, and page transitions.
3. **Styling: Tailwind CSS v4.0.0+ (`@tailwindcss/vite`)**
   * Configured directly via the Vite plugin array inside `astro.config.mjs` for lightning-fast compilation and utility classes.
4. **Icons:**
   * **Phosphor Icons (`@phosphor-icons/react`):** Used for standard UI layout.
   * **Lucide Icons (`lucide-react`):** Used for secondary UI indicators.
5. **Smooth Scrolling: Lenis**
   * Native browser scroll override for premium kinetic scrolling.
6. **Analytics & Telemetry: PostHog (`posthog-js`)**
   * Defer tracking initialization using `requestIdleCallback` to preserve Lighthouse Performance scores.

---

## 📂 3. Data Architecture

The primary database resides in the local filesystem to keep builds fast and independent of GitHub API rate limits:

* **File Path:** [src/data/github_stars.json](file:///code/jin/projects/trove/src/data/github_stars.json)
* **Metadata Structure:**
  ```json
  {
    "name": "example-repo",
    "full_name": "owner/example-repo",
    "html_url": "https://github.com/owner/example-repo",
    "description": "Short description of the repository...",
    "homepage": "https://example.com",
    "language": "TypeScript",
    "topics": ["ai", "llm", "agents"],
    "stars": 42000,
    "forks": 1200,
    "created_at": "2026-01-01T00:00:00Z",
    "updated_at": "2026-05-28T00:00:00Z",
    "license": "MIT",
    "is_fork": false,
    "archived": false,
    "owner_type": "Organization"
  }
  ```

---

## 🛡️ 4. Codebase Quality & Safety Guidelines

### A. Phosphor Icons Standards
> [!IMPORTANT]
> * **NEVER** import deprecated, non-suffixed Phosphor icons (e.g. `GraduationCap`, `Briefcase`, `ArrowLeft`).
> * **ALWAYS** use the direct standard suffixed versions of the icons (e.g. `GraduationCapIcon`, `BriefcaseIcon`, `ArrowLeftIcon`) directly from `@phosphor-icons/react` to ensure zero typescript deprecation warnings and maximum longevity.

### B. SSR-Safety Guidelines
Astro pre-renders all templates on the server during the build. Direct access to browser APIs will crash the compilation.
* Avoid using `window`, `document`, `localStorage`, or `sessionStorage` in components unless wrapped inside a React `useEffect` or guarded by checks like `if (typeof window !== 'undefined')`.

### C. SVG Diagram Standard
When inserting inline `<svg>` diagrams inside Markdown or component pages:
* Any multi-segment paths (like curved connector arrows) **must explicitly declare `fill="none"`** to avoid browser rendering glitches where arrows render as solid black wedges.

### D. Image Optimization Rules
* All media assets placed in `public/images/` must be optimized in WebP or AVIF formats.
* Individual asset sizes must be strictly under **200 KB** to preserve fast page loading scores.

---

## 🎯 5. Core Directory Pages Planned

1. **Homepage (`/`)**
   * Curated hero layout displaying total indexed "gems", top languages, and popular tags (AI/Agents, Frontend, Backend, DevTools).
   * Fast, client-side React search bar with instant autocomplete.
2. **Explore / Browse (`/explore`)**
   * Grid layout showing cards with repository names, tags, star counts, descriptions, and category groupings.
   * Multi-select filters for primary languages and topics.
3. **Gem Detail Page (`/gem/[slug]`)**
   * Dedicated pages for major tools containing repository statistics, license types, readme links, and recommended related tools.

---

## 🎨 6. Tailwind CSS v4 Theme & Styling Guidelines

### A. Custom Theme Variables
* Custom theme colors and fonts must be defined in the `@theme` block in `src/styles/global.css`.
* Tailwind v4 automatically exposes these theme configurations as native CSS custom properties prefixed with `--color-` (e.g. `--color-bg-body` from `--color-bg-body: var(--bg-body)`).

### B. Opacity Modifiers on CSS Variables
> [!CAUTION]
> * **DO NOT** use opacity modifiers directly on raw CSS variables with arbitrary values, e.g. `bg-[var(--bg-surface)]/60`. This outputs invalid CSS declarations like `background-color: var(--bg-surface)/0.6`, which cause browsers to reject or fail to compile the entire stylesheet.
> * **ALWAYS** use the registered theme color classes instead, such as `bg-bg-surface/60`, `border-border/80`, or `border-accent/20`. Tailwind CSS v4 processes these using the standard `color-mix` utility under the hood, ensuring perfect CSS rendering across all modern browsers.

---

## 📱 7. High-Density Compact Layout Refinement (V2)

In V2, the directory layout transitioned from a standard 3-column configuration to an information-dense, compact design structure optimized for professional developer analysis:

1. **4-Column Dynamic Bento Grid:**
   * Utilizes Tailwind utility `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` to maximize screen real estate on wider viewports.
   * Gap sizing is reduced to `gap-4` (`16px`) for visual cohesion.
2. **Repository Cards Compacting:**
   * Margins, paddings, and line heights are optimized (`p-3.5` padding, `h-[33px]` description height limit with `line-clamp-2`, and `11px` body fonts).
   * Metric bars are redesigned with thin horizontal separators and fully standardized Phosphor icon sets.
3. **Detail Page Compacting:**
   * Detail page header elements are scaled down (`w-12 h-12` logo size, `text-[20px]/[24px]` heading size).
   * All metrics grids and list items integrate corresponding Phosphor icons (`StarIcon`, `GitForkIcon`, `ClockIcon`, `CalendarIcon`, `TagIcon`, `ShieldCheckIcon`) to establish a uniform, visual-heavy metadata layout.

---

## ⚡ 8. Large Dataset Serialization Optimization (client-side data passing)

To avoid esbuild/Vite memory/stack exhaustion and syntax compilation crashes when passing large server-side datasets (such as `1,200+` parsed repository objects) to client-side scripts, follow these guidelines:

* **DO NOT** use Astro’s `<script define:vars={{ data }}>` wrapper for large collections. Astro serializes the variables directly into the compiled JavaScript bundle scope as a literal object, which can cause esbuild to throw parsing syntax errors (e.g. `Expected ")" but found "}"` due to unescaped special characters or size boundaries).
* **DO** serialize the data as a static inline JSON block in the HTML markup using Astro's `set:html` directive, and then read/parse it dynamically on the client:
  ```html
  <script id="repos-data" type="application/json" is:inline set:html={JSON.stringify(parsedRepos)}></script>

  <script>
    const allRepos = JSON.parse(document.getElementById('repos-data').textContent || '[]');
    // ... client-side logic
  </script>
  ```
  This keeps compilation extremely lightweight, ensures Vite treats the script as simple JS without massive data literals, and avoids encoding/unescaping issues entirely.

## 📝 9. Dynamic Client-Side Markdown README Parser & Custom Styles

To maintain high pre-rendering speeds and prevent slow server-side markdown parsing during the build of 1,200+ details pages, Trove leverages a lightweight client-side markdown parser in `src/pages/gem/[slug].astro` that executes on DOM ready.

### A. Parser Capability Highlights
* **Table Parsing**: Replaces markdown tables (`| col | col |`) with standard styled HTML elements (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<td>`, `<th>`) using regex splits before resolving paragraphs.
* **Blockquote Parsing**: Replaces `> text` with HTML `<blockquote>` tags.
* **Image Parsing**: Replaces `![alt](url)` with clean inline `<img>` tags before links are parsed to prevent broken bracket syntax rendering.
* **Relative URL Resolution**: Resolves relative repository links and images using raw GitHub CDN bases so that local assets render correctly.

### B. Custom Style System Overrides
Because standard CSS frameworks like Tailwind v4 typography do not bundle `@tailwindcss/typography` by default, custom CSS overrides for `#readme-content` are declared in the `<style>` block:
* Keeps font sizing clean (`13px` for copy, `11.5px` for code blocks).
* Wraps diagrams and long code commands securely with `overflow-x-auto` to prevent layout overflow.
* Styles tables with elegant alternating background rows and borders matching the global bento theme.

