# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`madlabs-web` — the MADLABS marketing site. A **client-only React 19 + Vite SPA**. No backend, no database, no API layer in this repo.

It was generated from `madlabs-master-template`. The template boilerplate that did not describe this project — `.env.example`, the `docs/01`–`docs/11` document templates, `Makefile`, `docker-compose.yml`, `cloudbuild.yaml`, `src/README.md`, `infrastructure/` and the empty `docs/` scaffolding folders — has been deleted, and `README.md` and `CONTRIBUTING.md` rewritten to match reality. What is left to be careful with:

- `scripts/setup.ps1` is a template bootstrap script written for a `SaaS` project type. Nothing here calls it.
- There is **no runtime env var usage** in `src/`.

**`docs/onboarding/DEVELOPER_GUIDE.md` is the detailed human-facing counterpart to this file.** When you change something that contradicts it, update it in the same PR.

The repo-wide agent rule files (`.cursorrules`, `.github/copilot-instructions.md`, `.Agents/RULES.md`) are the org-wide MADLABS constitution copied into every project. Several mandates in them (multi-tenant `companyId` scoping, `Decimal.js` for currency, Zod request validation, service-layer pattern, API response envelope) have **no surface area in this repo** — there are no queries, no money, no API. What does apply here: no `any` / no `@ts-ignore`, functional components only, PRs not direct pushes to `main`.

## Commands

```bash
npm install            # .npmrc sets legacy-peer-deps=true — required (React 19 peer ranges)
npm run dev            # Vite dev server, port 5173
npm run build          # tsc (typecheck, noEmit) then vite build -> dist/
npm run lint           # eslint, --max-warnings 0
npm run preview        # serve dist/
npm run test:e2e       # Playwright; auto-starts dev server via webServer config
npx playwright test tests/e2e/responsive.spec.ts --project=chromium   # single e2e file/project
```

**`npm run test` (vitest) currently does nothing useful** — there are zero unit test files and no `test` block in `vite.config.ts`. Adding the first unit test means adding vitest config (`test.environment: 'jsdom'`) plus jsdom + testing-library deps first.

Playwright runs two projects, `chromium` and `Mobile Chrome` (Pixel 5), both using `channel: 'chrome'` — a real Chrome install is required, not the bundled browser.

## Architecture

Entry: `src/main.tsx` → `src/App.tsx`. `App.tsx` owns the router, the global scroll listener, and the shell.

**Nav swap on scroll is App-level state, not per-component.** `App.tsx` tracks `window.scrollY > 150` and renders `<Navbar isVisible={!showSideNav} />` alongside `<SideNav isVisible={showSideNav} />` — both are always mounted, visibility is a prop. Changing the scroll threshold means editing `App.tsx`; the e2e test asserts the swap has happened by 300px.

Two kinds of page live in `src/pages`:

- `Home.tsx` is thin — an ordered list of ten landing sections from `src/components/landing`. The page order _is_ the visual order of the site, and `tests/e2e/responsive.spec.ts` asserts every section's root class is attached.
- The four product pages — `HRPlatform` (`/hr`), `KPITracker` (`/kpi`), `AIPersona` (`/ai-persona`), `ComTracker` (`/com-tracker`) — are self-contained, ~360–390 lines each, with all their markup inline rather than decomposed into `components/`. `AIPersona` and `ComTracker` are near-identical siblings; a change to one usually belongs in the other. `HRPlatform` and `KPITracker` carry a co-located `.css`; the other two don't.

`/about` and `/contact` are inline "Coming Soon" JSX inside `App.tsx`, not real pages. `Services.tsx` is a 17-line stub.

Components are grouped by role with a barrel per folder: `components/layout`, `components/landing`, `components/ui`. Import from the folder barrel (`from '../components/landing'`), which is what most code does — but `ui/index.ts` only exports `ColorBends`, `CountUp` and `GradientText`. `AnimatedHeading`, `NeonBorder` and `StarfieldButton` are missing from it and get imported by direct path. Add new `ui` components to the barrel.

### Styling: two systems coexist

1. **Plain CSS, one file per component**, co-located and imported by the component (`HeroSection.tsx` → `import './HeroSection.css'`). This is what the entire landing page and layout use. Class names are the e2e test's selectors (`.hero-section`, `.navbar-container`, `.sidenav-container`, `.hero-btn-primary`) — **renaming a section's root class breaks `tests/e2e/responsive.spec.ts`**.
2. **Tailwind**, used by `src/pages/Services.tsx` only, with a large Material-style token palette in `tailwind.config.ts` (`surface-*`, `on-*`, `primary`, `secondary`, `tertiary`) and fonts `font-headline` (Lexend) / `font-body` (Inter).

These are not reconciled: `tailwind.config.ts` defines a **light** palette (`background: #f0eee9`), while `src/index.css` hard-sets a **dark** shell (`--bg-color: #030303`, white body text) and `docs/DESIGN.md` specifies a third, dark, blue-anchored palette (`surface #0b1326`, accent `#0ea5e9`, Space Grotesk headlines). The live site is the dark one from `index.css`. `index.html` only loads Inter from Google Fonts — Lexend and Space Grotesk are referenced but never loaded. Pick deliberately and say which system you're following; don't assume the Tailwind tokens are live.

`docs/DESIGN.md` is a real, project-specific design system ("The Monolith Engineer") — worth reading before any visual work. Its hard rules: no 1px borders for sectioning (shift background color instead), no `rounded-full`/XL radii, no pure black, glassmorphism for floating elements (there's a `.glass-panel` utility in `src/index.css`).

### Animation and 3D

`framer-motion` drives section entrance animations (`HeroSection`, `Expertise`, `HowWeWork`, `Navbar`, `SideNav`, `CountUp`). Note both `framer-motion` and the newer `motion` package are in `dependencies`; **all source imports from `framer-motion`** — keep it that way rather than mixing.

`animejs` is a **third** animation library, used by exactly one file (`components/ui/AnimatedHeading.tsx`). Don't reach for it elsewhere without deciding to consolidate first.

`components/ui/ColorBends.tsx` is the only `three` consumer: a raw WebGL shader background with an imperative `useEffect` + `useRef` renderer loop. It's the one place in the codebase that isn't declarative React.

### SEO — currently inert

`components/SEO.tsx` renders `react-helmet-async`'s `<Helmet>`, but **nothing wraps the tree in `<HelmetProvider>`** (grep confirms zero occurrences). `<SEO>` on `Services.tsx` therefore has no effect. Fix by wrapping in `main.tsx` before relying on it.

## Conventions

- Conventional Commits, enforced by commitlint (`feat:`, `fix:`, `chore:`, `test:`, `docs:`, `refactor:`). `.husky/pre-commit` runs lint-staged (`eslint --fix --max-warnings 0` on staged TS, then prettier) and `.husky/commit-msg` runs commitlint. They only fire after `npm install` has run `prepare`.
- Branches: `feature/`, `fix/`, `chore/` (see `CONTRIBUTING.md`). Base branch here is `main` (this repo has no `dev`).
- `main` is protected: three **required** checks — `build-and-test (20.x)` (`npm ci` → lint → typecheck+build → Playwright), `scan` (gitleaks) and `Cloudflare Pages` — plus one approving review from a code owner (`@Mad-marketing-git/tech-leads`). `enforce_admins` is **on**, so `--admin` does not bypass any of it, for anyone. GitHub also forbids approving your own PR, so every change needs a second person: never plan a merge that depends on bypassing this.
- Prettier: single quotes, semicolons, trailing commas, print width 100. Run `npx prettier --write .` after edits.
- Path alias `@/*` → `src/*` is configured in both `vite.config.ts` and `tsconfig.json` but **unused** — existing imports are relative.
- TypeScript is `strict`; components are typed `React.FC<Props>` with an exported/local `interface`.
