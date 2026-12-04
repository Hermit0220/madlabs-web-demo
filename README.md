# MAD Labs — Marketing Website

The official MAD Labs marketing and product site, served at
**[madlabs.lk](https://madlabs.lk)**. A client-only React 19 + Vite
single-page app, deployed to Cloudflare Pages.

There is no backend, no database and no API layer in this repository.

**New here? Read [`docs/onboarding/DEVELOPER_GUIDE.md`](docs/onboarding/DEVELOPER_GUIDE.md) first** —
setup, architecture, styling, workflow and the traps specific to this repo.

---

## Tech stack

| Layer      | Technology                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------ |
| Framework  | React 19 + TypeScript 5 (`strict`)                                                         |
| Build tool | Vite 6                                                                                     |
| Routing    | React Router 7                                                                             |
| Animation  | Framer Motion (default), GSAP (`TextType`), anime.js (`AnimatedHeading`, legacy)           |
| 3D         | three.js (`ColorBends` shader background only)                                             |
| Icons      | Lucide React                                                                               |
| Styling    | Plain CSS, one file per component. Tailwind is configured but used by `Services.tsx` alone |
| E2E tests  | Playwright — `chromium` and `Mobile Chrome`, both pinned to real Chrome                    |
| Hosting    | Cloudflare Pages, automatic on merge to `main`                                             |

---

## Getting started

Requires **Node 20 LTS** and a real **Google Chrome** install (Playwright pins
`channel: 'chrome'`).

```bash
npm install     # not npm ci — the prepare script wires the git hooks
npm run dev     # http://localhost:5173
```

`.npmrc` sets `legacy-peer-deps=true` deliberately, for React 19's peer ranges.

| Command            | What it does                                    |
| ------------------ | ----------------------------------------------- |
| `npm run dev`      | Dev server on port 5173                         |
| `npm run build`    | `tsc` typecheck, then `vite build` into `dist/` |
| `npm run lint`     | ESLint, `--max-warnings 0`                      |
| `npm run preview`  | Serve the built `dist/`                         |
| `npm run test:e2e` | Playwright; starts the dev server itself        |

`npm run test` is currently a no-op — there are no unit test files and no
vitest config block yet.

---

## Routes

| Route                | Page                                                   |
| -------------------- | ------------------------------------------------------ |
| `/`                  | `pages/Home.tsx` — ten landing sections, in file order |
| `/hr`                | Simpala HR platform                                    |
| `/kpi`               | KPI tracker                                            |
| `/ai-persona`        | AI Persona simulator                                   |
| `/com-tracker`       | Commission tracker                                     |
| `/services`          | A stub                                                 |
| `/about`, `/contact` | Inline "Coming Soon" in `App.tsx`, not real pages      |

---

## Layout

```
src/
├── components/
│   ├── layout/     Navbar, SideNav, Footer
│   ├── landing/    the ten Home sections
│   └── ui/         ColorBends, CountUp, GradientText, ShinyText, TextType,
│                   MobileScrollVideo, AnimatedHeading, NeonBorder, StarfieldButton
├── pages/          Home + the four product pages + Services
├── assets/         images, logos, videos
├── App.tsx         router, global scroll listener, page shell
└── main.tsx        entry
```

Each folder has a barrel (`index.ts`) — import from the folder, not the file.
Note that `AnimatedHeading`, `NeonBorder` and `StarfieldButton` are not yet in
the `ui` barrel and are imported by direct path.

---

## Contributing

Branch from `main` (this repo has no `dev`), open a pull request, and get a
review from a code owner. Three checks must pass: `build-and-test (20.x)`,
`scan` and `Cloudflare Pages`.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the short version and
[`docs/onboarding/DEVELOPER_GUIDE.md`](docs/onboarding/DEVELOPER_GUIDE.md) for
the detailed one.

---

## Other documents

| Document                                                                   | What it covers                                                       |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`docs/DESIGN.md`](docs/DESIGN.md)                                         | The design system — "The Monolith Engineer". Read before visual work |
| [`docs/onboarding/DEVELOPER_GUIDE.md`](docs/onboarding/DEVELOPER_GUIDE.md) | Full developer guide                                                 |
| [`CLAUDE.md`](CLAUDE.md)                                                   | The same orientation, written for coding agents                      |
| [`SECURITY.md`](SECURITY.md)                                               | Vulnerability reporting                                              |
| [`CHANGELOG.md`](CHANGELOG.md)                                             | Release history                                                      |
