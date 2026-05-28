# Trove — Core Design System & Theme Reference

> [!NOTE]
> This document is the single source of truth (SSoT) for the **Trove** visual identity, component design specifications, spacing system, color tokens, and interaction philosophy. Any developer or AI agent building or modifying Trove **must** read and strictly follow this guide.

---

## 1. Visual Archetype & Conceptual Vision

Trove is engineered around a **Developer-Grade Minimal Directory** archetype. The aesthetic draws from the precision of developer tools like Linear, Vercel, and Raycast — clean grid layouts, sharp typographic hierarchy, subtle borders, and zero visual noise. The design should feel like something a senior engineer built for other engineers: fast, functional, beautiful.

```mermaid
graph TD
    A["Visual Archetype: Developer Minimal"] --> B["Strict Grid Layout (3-column responsive)"]
    A --> C["Flat Indigo Brand Color (No rainbows)"]
    A --> D["Sharp Typography (Monospace + Sans)"]
    A --> E["Minimal Borders & Subtle Hover States"]
```

### Core Philosophy

- **Function over Decoration:** Every visual element must serve the directory's purpose — helping developers quickly find, evaluate, and compare open-source tools.
- **Dark-First, Light-Parity:** Dark mode is the default and primary aesthetic. Light mode has strict visual parity — no compromises, no gray soup.
- **Indigo-Anchored Brand Identity:** The brand color `#4f46e5` (Indigo-600) is the sole accent. It is used sparingly — badges, active states, links, star counts — not as a background flood.
- **Typographic Hierarchy:** Information density is managed entirely through font size, weight, and muted color steps — not borders, cards-within-cards, or visual chrome.
- **Zero Visual Clutter:** No gradients on backgrounds. No shadow soup. No decorative icons. Every pixel earns its place.

---

## 2. Color System

All colors are declared as CSS custom properties in `src/styles/global.css` using HSL values for easy manipulation and consistent theme switching.

### Token Reference Table

| Token | Dark Mode | Light Mode | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg-body` | `hsl(0 0% 4%)` (`#0a0a0a`) | `hsl(0 0% 97%)` (`#f7f7f7`) | Global page background |
| `--bg-surface` | `hsl(0 0% 8%)` (`#141414`) | `hsl(0 0% 100%)` (`#ffffff`) | Card and panel backgrounds |
| `--bg-elevated` | `hsl(0 0% 11%)` (`#1c1c1c`) | `hsl(0 0% 96%)` (`#f5f5f5`) | Hovered card, dropdown, tooltip |
| `--text-primary` | `hsl(0 0% 95%)` (`#f2f2f2`) | `hsl(0 0% 9%)` (`#171717`) | Headings, repo names, primary labels |
| `--text-secondary` | `hsl(0 0% 55%)` (`#8c8c8c`) | `hsl(0 0% 40%)` (`#666666`) | Descriptions, metadata, dates |
| `--text-muted` | `hsl(0 0% 35%)` (`#595959`) | `hsl(0 0% 62%)` (`#9e9e9e`) | Placeholder text, disabled labels |
| `--accent` | `hsl(245 70% 60%)` (`#6366f1`) | `hsl(245 70% 55%)` (`#4f46e5`) | Links, active states, badges |
| `--accent-subtle` | `hsl(245 70% 60% / 0.12)` | `hsl(245 70% 55% / 0.10)` | Accent tinted hover backgrounds |
| `--border` | `hsl(0 0% 14%)` (`#242424`) | `hsl(0 0% 88%)` (`#e0e0e0`) | Card borders, dividers |
| `--border-subtle` | `hsl(0 0% 11%)` (`#1c1c1c`) | `hsl(0 0% 93%)` (`#ededed`) | Inset separators |

### Brand Color — Indigo

The single brand accent color used across the entire product:

```
Primary:  #4f46e5  (Indigo-600) — Used on interactive elements, CTA buttons, and logo
Hover:    #4338ca  (Indigo-700) — Hover/pressed state of the primary
Light bg: #eef2ff  (Indigo-50)  — Light mode subtle tinted backgrounds only
```

> [!IMPORTANT]
> **Never** use more than one accent hue anywhere on the same page. Trove uses **only** Indigo as an accent. Do not introduce secondary blues, greens, oranges, or purples for UI elements — reserve all non-indigo colors strictly for repo language tags (which display the GitHub-standard language colors).

---

## 3. Typography

### Font Stack

```css
/* Primary — Clean developer sans-serif */
font-family: 'Geist', 'Inter', system-ui, -apple-system, sans-serif;

/* Monospace — For star counts, metadata stats, code snippets */
font-family: 'Geist Mono', 'JetBrains Mono', 'Fira Code', monospace;
```

> [!TIP]
> Load Geist (Vercel's open-source font) via `@fontsource/geist` or CDN. It is engineered for data-dense UIs and reads cleanly at small sizes — perfect for a directory product. Fall back to Inter if unavailable.

### Type Scale

| Role | Size | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `display` | `2.5rem` (40px) | 700 | 1.1 | Hero headline only |
| `title-lg` | `1.5rem` (24px) | 600 | 1.25 | Page section headings |
| `title-md` | `1.125rem` (18px) | 600 | 1.3 | Card repo name / tool name |
| `body` | `0.9375rem` (15px) | 400 | 1.6 | Card descriptions, body copy |
| `label` | `0.8125rem` (13px) | 500 | 1.4 | Tags, badges, category chips |
| `mono` | `0.8125rem` (13px) | 400 | 1.5 | Star counts, fork counts, dates |
| `caption` | `0.75rem` (12px) | 400 | 1.4 | Metadata hints, tooltip text |

> [!IMPORTANT]
> **Never** use `font-weight: 800` or `900` anywhere in the UI — it creates a heavy, non-developer aesthetic. Cap weights at `700` for display-level headlines and `600` for UI titles. All body text must remain at `400`.

---

## 4. Spacing & Sizing System

Trove uses an **8px base unit** system. All margins, paddings, gaps, and border radii are multiples of 4px or 8px.

### Spacing Scale

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` | `4px` | Tight internal icon gaps |
| `space-2` | `8px` | Inner card padding (tight) |
| `space-3` | `12px` | Tag padding, chip gaps |
| `space-4` | `16px` | Standard card padding (all sides) |
| `space-5` | `20px` | Section sub-gap |
| `space-6` | `24px` | Column gap in grid |
| `space-8` | `32px` | Section padding top/bottom |
| `space-12` | `48px` | Hero section vertical rhythm |
| `space-16` | `64px` | Page-level vertical sections |

### Border Radius

| Context | Radius |
| :--- | :--- |
| Card | `8px` |
| Tag / Badge / Chip | `4px` |
| Input / Search bar | `6px` |
| Button | `6px` |
| Avatar | `50%` (circle) |
| Tooltip | `4px` |

> No `rounded-full` on rectangular elements — it looks toy-like. Pills are only for category filter tags.

---

## 5. Layout & Grid System

### Page Grid

Trove uses a **max-width content column** with a centered layout. It supports both the legacy 3-column configuration and the new premium high-density 4-column layout:

```
Max content width:   1200px
Page side padding:   24px (mobile: 16px)
Grid column count:   4 (xl desktop ≥1280px) → 3 (lg desktop ≥1024px) → 2 (tablet ≥768px) → 1 (mobile)
Card grid gap:       16px (high-density gap-4) [Legacy: 24px]
```

### Breakpoints

| Name | Width | Layout Change |
| :--- | :--- | :--- |
| `sm` | ≥ 480px | Single column, full-width cards |
| `md` | ≥ 768px | 2-column card grid (high-density compact layout) |
| `lg` | ≥ 1024px | 3-column card grid |
| `xl` | ≥ 1280px | 4-column high-density bento grid |

### Page Anatomy

```
┌─────────────────────────────────────────────┐
│  Navbar: Logo | Nav links | Theme toggle    │  Height: 48px (high-density), sticky
├─────────────────────────────────────────────┤
│                                             │
│  Hero section (Homepage only)               │  Padding: 64px top, 48px bottom
│  H1 → Subtitle → Search Bar                │
│                                             │
├─────────────────────────────────────────────┤
│  Filter bar: Search + Filters + Sort        │  Height: 48px, sticky below navbar
├─────────────────────────────────────────────┤
│                                             │
│  4-column Card Grid (gap: 16px)             │  Padding: 32px top, 64px bottom
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐                    │
│  │   │ │   │ │   │ │   │                    │
│  └───┘ └───┘ └───┘ └───┘                    │
│                                             │
├─────────────────────────────────────────────┤
│  Footer: Logo | Subtitle | Links | Count    │  Padding: 32px
└─────────────────────────────────────────────┘
```

---

## 6. Component Specifications

### A. Repository Card

The primary UI unit. Modeled after the OpenAlternative card pattern but stripped further for minimal visual weight. Now available in high-density configuration.

#### Legacy Layout (3-column context):
```
┌──────────────────────────────────────┐  ← border: 1px solid var(--border)
│  [Logo 32x32]  Repo Name   [Lang]   │  ← Card header: padding 16px, gap 12px
│                                      │
│  Short description text here, two    │  ← Body: text-secondary, 15px, 2 lines max
│  lines max, then ellipsis overflow   │
│                                      │  ← Separator: 1px var(--border-subtle)
│  ★ 42,000    ⑂ 1,200   ⏱ 2h ago   │  ← Stat row: monospace, text-muted, 13px
└──────────────────────────────────────┘  ← border-radius: 8px, bg: var(--bg-surface)
```

#### High-Density Compact Layout (V2 4-column context):
```
┌──────────────────────────────────────┐  ← border: 1px solid var(--border)
│  [Logo 32x32]  Repo Name             │  ← Card header: padding 14px (p-3.5), gap 10px
│  [Language]                          │  ← Sub-label: text-[10px] monospace
│                                      │
│  Short description text, h-[33px]    │  ← Body: text-secondary, text-[11px], line-clamp-2
│                                      │
│  Alt to: Alt1, Alt2                  │  ← Sub-stats: text-[10px], font-sans
│  ──────────────────────────────────  │  ← Separator: 1px var(--border-subtle)
│  ★ Stars     Forks     Last commit   │  ← Stat rows: flex table style, text-[11px]
└──────────────────────────────────────┘  ← border-radius: 8px (rounded-lg), bg: var(--bg-surface)
```

**Card States:**
- **Idle:** `background: var(--bg-surface)`, `border: 1px solid var(--border)`
- **Hovered:** `background: var(--bg-elevated)`, border stays, subtle `box-shadow: 0 2px 8px rgba(0,0,0,0.12)` in dark
- **Active/Clicked:** Scale `0.99` for 100ms, then release

> [!IMPORTANT]
> **Never** add colored left-border accents, glow effects, or animated borders to cards. Cards must remain flat. The only motion allowed is background color shift on hover.

**Stat Row Icon Usage:**
- Star: `StarIcon` from `@phosphor-icons/react`
- Fork: `GitForkIcon` from `@phosphor-icons/react`
- Clock: `ClockIcon` from `@phosphor-icons/react`
- All stat icons: `14px` size, `var(--text-muted)` color

### B. Search Bar

```
┌─────────────────────────────────────────────┐
│ 🔍  Search tools...                         │  ← height: 40px, padding: 0 12px
└─────────────────────────────────────────────┘
```

- Background: `var(--bg-surface)`
- Border: `1px solid var(--border)`
- Border radius: `6px`
- Focus ring: `2px solid var(--accent)` with `outline-offset: 1px`
- Placeholder: `var(--text-muted)`
- Icon: `MagnifyingGlassIcon`, `18px`, `var(--text-muted)`

### C. Filter Chips / Category Tags

Small pill-shaped selectable filters above the card grid:

- **Idle:** `background: var(--bg-elevated)`, `border: 1px solid var(--border)`, `color: var(--text-secondary)`
- **Active:** `background: var(--accent-subtle)`, `border: 1px solid var(--accent)`, `color: var(--accent)`
- Height: `28px`, padding: `0 10px`, font: `13px / 500`
- Border radius: `4px`

### D. Language Tag (on cards)

A small inline chip showing the primary GitHub language of the repository:

- Uses the GitHub language color map (e.g., TypeScript = `#3178c6`, Python = `#3572A5`, Rust = `#dea584`)
- Rendered as: colored `8px` circle dot + language name text in `var(--text-muted)` at `12px` (Legacy) or a monospace text string under the title at `10px` (High-Density)
- **Never** full colored backgrounds — dot-only for the language color

### E. Navbar

```
Logo (24px height)    Nav: Browse · Categories · Submit     [🔍] [🌙]
```

- Height: `56px`
- Background: `var(--bg-body)` with `border-bottom: 1px solid var(--border)`
- `backdrop-filter: blur(12px)` when scrolled past 10px
- Logo height: `24px` (SVG)
- Nav links: `14px / 500`, `var(--text-secondary)` → hover: `var(--text-primary)`
- Active nav link: `var(--text-primary)` with an `2px` indigo underline
- Sticky, `z-index: 100`

### F. Footer

- Minimal: Logo mark + "Trove" wordmark (left) | "X repos indexed" count (right)
- Background: `var(--bg-body)`, `border-top: 1px solid var(--border)`
- Padding: `32px 24px`
- Text: `var(--text-muted)` at `13px`

---

## 7. Dark & Light Theme Specifications

### Dark Mode (Default)

The default state. Background is near-black (not pure black). Surfaces are dark charcoal. Text is off-white (not pure white). This avoids OLED burn-in contrast fatigue.

```css
[data-theme='dark'] {
  --bg-body:      hsl(0 0% 4%);     /* #0a0a0a */
  --bg-surface:   hsl(0 0% 8%);     /* #141414 */
  --bg-elevated:  hsl(0 0% 11%);    /* #1c1c1c */
  --text-primary: hsl(0 0% 95%);    /* #f2f2f2 */
  --text-secondary:hsl(0 0% 55%);   /* #8c8c8c */
  --text-muted:   hsl(0 0% 35%);    /* #595959 */
  --accent:       hsl(245 70% 60%); /* #6366f1 — slightly lighter for dark bg legibility */
  --accent-subtle:hsl(245 70% 60% / 0.12);
  --border:       hsl(0 0% 14%);    /* #242424 */
  --border-subtle:hsl(0 0% 11%);    /* #1c1c1c */
}
```

### Light Mode

Clean white surfaces. Text is near-black. Indigo reads at full, richer depth on light backgrounds.

```css
[data-theme='light'] {
  --bg-body:      hsl(0 0% 97%);    /* #f7f7f7 */
  --bg-surface:   hsl(0 0% 100%);   /* #ffffff */
  --bg-elevated:  hsl(0 0% 96%);    /* #f5f5f5 */
  --text-primary: hsl(0 0% 9%);     /* #171717 */
  --text-secondary:hsl(0 0% 40%);   /* #666666 */
  --text-muted:   hsl(0 0% 62%);    /* #9e9e9e */
  --accent:       hsl(245 70% 55%); /* #4f46e5 — full indigo-600 saturation */
  --accent-subtle:hsl(245 70% 55% / 0.10);
  --border:       hsl(0 0% 88%);    /* #e0e0e0 */
  --border-subtle:hsl(0 0% 93%);    /* #ededed */
}
```

> [!TIP]
> The theme toggle writes `data-theme="dark"` or `data-theme="light"` on the `<html>` element. Persist the preference in `localStorage` under the key `"trove-theme"`. Default to dark if no preference is stored.

---

## 8. Interaction & Motion Design

Trove uses **micro-interactions only** — no page-level animations or route transition theatrics.

### Principles

- **Duration:** Keep all transitions between `100ms` and `200ms`. Nothing should feel sluggish or dramatic.
- **Easing:** Use `ease-out` for entering states, `ease-in` for exiting.
- **No layout animations:** Never animate `width`, `height`, or `top/left` — only `transform` and `opacity` are permitted (GPU compositing only).

### Transition Definitions

```css
/* Card hover background */
transition: background-color 150ms ease-out, box-shadow 150ms ease-out;

/* Button/chip state change */
transition: background-color 100ms ease-out, border-color 100ms ease-out, color 100ms ease-out;

/* Navbar blur on scroll */
transition: backdrop-filter 200ms ease-out;

/* Theme toggle (icon swap) */
transition: opacity 150ms ease-out, transform 150ms ease-out;
```

### Scroll Behavior

- **Lenis** is initialized globally for smooth kinetic scrolling.
- Lenis should be initialized in a single entry-point component (e.g., `<LenisProvider />`) and not re-initialized per-route.
- `lerp: 0.08` — a subtle, developer-appropriate feel (not floaty).

---

## 9. Logo & Brand Mark

The Trove logo is a geometric, stacked T-form symbol:

- **Shape:** Top horizontal crossbar (straight ends) + 4 progressively narrowing horizontal bars below + a central vertical stem terminating flush with the last bar.
- **Color:** Flat solid `#4f46e5` (Indigo-600). Single color only. No gradients in the final logo.
- **Files:** [`public/logo.svg`](file:///code/jin/projects/trove/public/logo.svg) and [`public/favicon.svg`](file:///code/jin/projects/trove/public/favicon.svg)
- **Usage on dark backgrounds:** Use white (`#ffffff`) monochrome version.
- **Usage on light backgrounds:** Use the brand indigo (`#4f46e5`) version.
- **Minimum clear space:** Equal to the width of the vertical stem on all four sides.
- **Never** stretch, rotate, add drop-shadows, or add outlines to the logo mark.

---

## 10. Accessibility & Contrast Standards

| Text Pairing | Ratio Target | Standard |
| :--- | :--- | :--- |
| `--text-primary` on `--bg-body` | ≥ 7:1 | WCAG AAA |
| `--text-secondary` on `--bg-surface` | ≥ 4.5:1 | WCAG AA |
| `--accent` on `--bg-body` (dark) | ≥ 4.5:1 | WCAG AA |
| `--accent` on `--bg-body` (light) | ≥ 4.5:1 | WCAG AA |

- All interactive elements must have a visible `:focus-visible` ring: `outline: 2px solid var(--accent); outline-offset: 2px`.
- No element should rely solely on color to convey information (e.g., always pair language color dot with a text label).
