# AGENTS.md — Black Room Tattoo Gallery

This file contains everything an AI coding agent needs to know to work effectively on this project.

---

## Project Overview

This is a **private demo / microsite** for "Black Room Tattoo Gallery", a tattoo studio located in Arequipa, Peru. It is a single-page React application composed of vertically stacked sections. The site is explicitly marked as a non-official demo with `noindex, nofollow` metadata. No real tattoo images are used — the design relies on abstract CSS gradients, SVG patterns, and typography placeholders.

**Key facts:**
- Primary CTA is a hardcoded WhatsApp link: `https://wa.me/51920445833`
- Bilingual content: primarily Spanish with an English section for tourists
- Dark gallery aesthetic: deep black backgrounds with bone-white text and red/bronze accents

---

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | React | ^19.2.0 |
| Language | TypeScript | ~5.9.3 |
| Build Tool | Vite | ^7.2.4 |
| Styling | Tailwind CSS | ^3.4.19 |
| UI Components | shadcn/ui (new-york style) | — |
| UI Primitives | Radix UI | various |
| Icons | lucide-react | ^0.562.0 |
| Routing | react-router | ^7.6.1 (BrowserRouter wrapper only) |
| Forms | react-hook-form + zod | ^7.70.0 + ^4.3.5 |
| Charts | recharts | ^2.15.4 |
| Carousel | embla-carousel-react | ^8.6.0 |
| Themes | next-themes | ^0.4.6 |

**Dev tooling:**
- ESLint 9 (flat config) with `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- `kimi-plugin-inspect-react` (development-only Vite plugin)

---

## Build and Run Commands

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

**Notes:**
- Vite `base` is set to `./` for relative-path deployments.
- TypeScript uses project references (`tsconfig.json` → `tsconfig.app.json` + `tsconfig.node.json`).
- Build output goes to `dist/` (gitignored).

---

## Code Organization

```
src/
  main.tsx              # Entry point: React 19 StrictMode + BrowserRouter
  App.tsx               # Root component: linear composition of all sections
  index.css             # Global styles, Tailwind directives, custom theme, animations
  App.css               # Default Vite template styles (mostly unused)
  components/ui/        # 50+ shadcn/ui primitive components
  hooks/                # Custom hooks (use-mobile.ts)
  lib/                  # Utilities (utils.ts — cn() className merger)
  pages/                # Orphaned Vite default page (Home.tsx, unused)
  sections/             # Page sections rendered in order by App.tsx
    Navigation.tsx      # Fixed navbar with scroll-aware backdrop, mobile hamburger menu
    Hero.tsx            # Full-viewport hero with CSS textures, intersection-observer animations
    CuratedWorks.tsx    # Filterable masonry gallery of placeholder pieces
    GalleryExperience.tsx # 4-step process cards (Consulta → Diseño → Sesión → Curación)
    ArtistsStyles.tsx   # 6-style grid (Blackwork, Fine Line, Anime, Realismo, Cover Up, Neo Traditional)
    SchoolCourses.tsx   # Tattoo course reference section (disclaimer: unverified content)
    ForTourists.tsx     # Bilingual section targeting tourists
    BookingCTA.tsx      # Main conversion section with WhatsApp, address, hours, TikTok
    Footer.tsx          # Brand info, contact, demo disclaimers, no-index notice
```

---

## Path Aliases

Configured in both `tsconfig.json` and `vite.config.ts`:

- `@/` → `./src/`

Import examples:
```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
```

---

## Code Style Guidelines

### TypeScript
- **Strict mode is enabled** (`strict: true`).
- Unused locals and unused parameters are compile errors (`noUnusedLocals`, `noUnusedParameters`).
- `verbatimModuleSyntax: true` — use `import type { ... }` for type-only imports.
- Target: ES2022, JSX: `react-jsx`.

### ESLint
- Flat config in `eslint.config.js`.
- Targets `**/*.{ts,tsx}`.
- Ignores `dist/`.
- Rules from: `@eslint/js` recommended, `typescript-eslint` recommended, `react-hooks` recommended, `react-refresh` vite.

### Styling Conventions
- **Tailwind first.** Most styling is done via Tailwind utility classes.
- Extensive use of arbitrary Tailwind values for brand colors, e.g.:
  - `text-[#F2EFEA]/50`
  - `bg-[#050505]`
  - `border-[#F2EFEA]/5`
- Custom CSS properties in `index.css` for the brand palette:
  - `--br-black-deep: #050505`
  - `--br-black-gallery: #0B0B0B`
  - `--br-charcoal: #121212`
  - `--br-graphite: #1C1C1C`
  - `--br-bone: #F2EFEA`
  - `--br-red: #8B1E24`
  - `--br-bronze: #B89B5E`
- Custom utility classes are defined in `index.css` `@layer components`:
  - `.font-display` (Bebas Neue) for headings
  - `.font-body` (Inter) for body text
  - `.text-bone`, `.bg-deep`, `.accent-red`, `.border-subtle`, etc.
- Component-scoped `<style>` tags are occasionally used in section components for keyframe animations (e.g. `.hero-animate`).

### Component Patterns
- shadcn/ui components use `data-slot` attributes and the `cn()` utility for class merging.
- Components are default-exported function components.
- Sections use a consistent scroll-reveal animation pattern:
  - `useRef<HTMLElement>` + `IntersectionObserver` → `isVisible` state
  - `transition-all duration-700` with `opacity-0 translate-y-6` → `opacity-100 translate-y-0`
  - Staggered delays via inline `style={{ transitionDelay: "${index * 100}ms" }}`

### Naming
- Components: PascalCase files, default export
- Hooks: camelCase, prefixed with `use`
- Utilities: camelCase

---

## Testing

**There is currently no testing infrastructure.**

- No test runner is installed (no Vitest, Jest, Playwright, or Cypress).
- No test files exist.
- If you add tests, prefer **Vitest** (aligns with the Vite ecosystem) and place tests alongside source files or in a `__tests__/` directory.

---

## Security Considerations

- The site is marked `noindex, nofollow` in `index.html`.
- It is explicitly a private demo with multiple disclaimers stating content is unverified and not for public indexing.
- WhatsApp links use `target="_blank"` with `rel="noopener noreferrer"` — this pattern is already followed.
- No authentication, no sensitive data handling, no API calls.

---

## shadcn/ui Conventions

- Style: `new-york`
- RSC: `false`
- TSX: `true`
- Base color: `slate`
- CSS variables: `true`
- Icon library: `lucide`

To add a new shadcn/ui component, use the CLI (if available) or copy the pattern from existing components in `src/components/ui/`. Components should:
1. Import `cn` from `@/lib/utils`
2. Use `class-variance-authority` for variants
3. Re-export Radix UI primitives with Tailwind styling

---

## Known Issues / Orphaned Code

- `src/pages/Home.tsx` is a stale Vite default counter page. It is **never imported** and can be removed.
- `src/App.css` is only imported by `Home.tsx` and is effectively dead code.
- `react-router` is initialized in `main.tsx` with `<BrowserRouter>`, but the app has no `<Routes>` or `<Route>` elements. It is effectively a single-page app with an unused router wrapper.

---

## Deployment Notes

- The site is a static SPA. Build with `npm run build` and deploy the `dist/` folder.
- Because `base` is `./`, assets use relative paths. Ensure the hosting environment serves `index.html` for all routes if you later add client-side routing.

---

## Useful References

- `info.md` — Setup notes documenting installed shadcn/ui components and versions.
- `README.md` — Standard Vite + React + TypeScript template README with ESLint expansion suggestions.
