# Portfolio — Ng Wen Jing

Personal portfolio site. React + Vite, no UI framework — just CSS custom properties.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run lint
```

## Design system

Dark, purple-tinted, typographic. Borders carry the structure — no shadows, no glass.
All tokens live at the top of [`src/index.css`](src/index.css); change them there rather
than hardcoding values in component CSS.

| Token | Value | Used for |
| --- | --- | --- |
| `--bg` | `#13111c` | Page base |
| `--bg-elev` | `#0d0c14` | Cards, footer — reads *inset*, darker than the page |
| `--bg-soft` | `#191725` | Chips, hover fills |
| `--border` | `rgba(255,255,255,.10)` | Every hairline |
| `--border-hi` | `rgba(255,255,255,.22)` | Hover / emphasis |
| `--accent` | `#553f83` | Primary buttons |
| `--accent-fg` | `#b69cf0` | Accent text, glows |
| `--serif` | IBM Plex Serif | Display type only, weight 400–500, tracking `-0.02em` |
| `--sans` | Inter | Body and UI |
| `--mono` | IBM Plex Mono | Labels, tags, metadata |

Two rules keep it coherent: **serif is for headings only**, and **sections are separated
by a hairline (`.section-divider`), never by alternating background fills.**

## Structure

```
src/
  index.css              tokens, reset, section rhythm, .btn, .card
  App.jsx                section order
  components/
    Navbar.jsx           fixed, blurs on scroll, scroll-spy + mobile sheet
    Hero.jsx             headline + "overview" panel
    Starfield.jsx        seeded PRNG starfield, deterministic across renders
    About.jsx            bio, photo, count-up stats
    Experience.jsx       GovTech role + education rows
    Skills.jsx           grouped tag cards
    Projects.jsx         project cards
    SpotlightCard.jsx    cursor-following border glow
    Contact.jsx          email CTA + social strip
    Footer.jsx
    ScrollReveal.jsx     IntersectionObserver fade-up wrapper
```

Content is plain arrays at the top of each section component — edit `projects` in
`Projects.jsx`, `groups` in `Skills.jsx`, `stats` in `About.jsx`, and `roles` /
`education` in `Experience.jsx`. Keep these in sync with the resume.

## Accessibility

`prefers-reduced-motion` is honoured globally in `index.css`, which neutralises the
starfield twinkle, the reveal transitions, and smooth scrolling.
