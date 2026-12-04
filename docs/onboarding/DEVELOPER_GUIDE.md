# Developer Guide — madlabs-web

Everything you need to go from a fresh clone to a merged pull request on this
project. Read it once end to end before you write any code; the "Things that
will bite you" section alone will save you an afternoon.

---

## 1. What this project is — and what it is not

`madlabs-web` is the MADLABS marketing site: a **client-only React 19 + Vite
single-page app**. It is deployed to Cloudflare Pages and serves madlabs.lk.

There is **no backend, no database and no API layer in this repository**. That
matters more than it sounds, because a lot of the paperwork around this repo was
copied from `madlabs-master-template` and describes a full-stack service that
does not exist here.

The template boilerplate that used to sit in this repository — `.env.example`,
the `docs/01`–`docs/11` document templates, `Makefile`, `docker-compose.yml`,
`cloudbuild.yaml`, `src/README.md`, `infrastructure/` and the empty `docs/`
scaffolding folders — has been deleted, and `README.md` and `CONTRIBUTING.md`
have been rewritten to describe what is actually here. If you are reading an
older clone or an old branch, treat all of those as fiction.

One thing left behind that still needs care: `scripts/setup.ps1` is a template
bootstrap script written for a `SaaS` project type, and nothing in this repo
calls it.

**Do trust:** `package.json`, `src/`, `CLAUDE.md`, `docs/DESIGN.md`, and this
guide. When something disagrees with the code, the code wins.

The org-wide rule files (`.cursorrules`, `.github/copilot-instructions.md`,
`.Agents/RULES.md`) are the MADLABS engineering constitution copied into every
project. The parts about multi-tenancy, `Decimal.js` for currency, Zod request
validation and the service-layer pattern have no surface area here. The parts
that **do** apply: no `any`, no `@ts-ignore`, functional components only, and
never push straight to `main`.

---

## 2. Before you start

| Requirement                                         | Why                                                                                                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Node 20 LTS**                                     | CI runs 20.x. Newer usually works locally, but if something builds for you and fails in CI, check this first.                                    |
| **A real Google Chrome install**                    | Both Playwright projects pin `channel: 'chrome'`. The browser Playwright downloads is not enough — the tests will not run without Chrome itself. |
| **Write access to `Mad-marketing-git/madlabs-web`** | Ask the Tech Lead.                                                                                                                               |
| **Git configured with your real name and email**    | It ends up in the commit history.                                                                                                                |

### The remote trap

Clones of this project often carry **two remotes**, because the repo was
generated from a GitHub template:

```bash
git remote -v
# origin  https://github.com/Mad-marketing-git/madlabs-master-template.git
# web     https://github.com/Mad-marketing-git/madlabs-web.git
```

If you see that, **`origin` is the wrong repository.** It is the shared scaffold
used to generate other MADLABS projects. Pushing there does nothing useful and
pollutes a repo other teams depend on — it has already happened once.

Check where your `main` points before your first push:

```bash
git status -sb | head -1     # want: ## main...web/main
```

If it says `origin/main`, fix it:

```bash
git branch --set-upstream-to=web/main main
```

And push explicitly by remote name until you are sure:

```bash
git push web feature/your-branch
```

**The reliable tell:** a pull request on the correct repository shows a
**Cloudflare Pages** check. If your PR only has `build-and-test` and `scan`, you
opened it against the template. Close it and start again.

If you cloned fresh from `madlabs-web` directly, you will have a single `origin`
pointing at the right place and none of this applies.

---

## 3. First run

```bash
git clone https://github.com/Mad-marketing-git/madlabs-web.git
cd madlabs-web
npm install
npm run dev
```

The site is at **http://localhost:5173**.

### Two things about `npm install`

**Use `npm install`, not `npm ci`, for your first setup.** The `prepare` script
runs `husky install`, which points git at the repo's hooks. Until that has run
once, your commits silently skip both the linter and the commit-message check —
and you will find out at the PR stage instead of at the commit stage. Verify:

```bash
git config --get core.hooksPath     # want: .husky
```

**Do not fight the peer dependency warnings.** `.npmrc` sets
`legacy-peer-deps=true` on purpose, because React 19's peer ranges are not yet
satisfied by parts of the dependency tree. Do not add `--force`, and do not
"fix" the versions to make the warnings go away without talking to the Tech
Lead first.

### The commands you will actually use

| Command                                                               | What it does                                                 |
| --------------------------------------------------------------------- | ------------------------------------------------------------ |
| `npm run dev`                                                         | Vite dev server on port 5173, hot reload                     |
| `npm run build`                                                       | `tsc` typecheck (no emit) **then** `vite build` into `dist/` |
| `npm run lint`                                                        | ESLint with `--max-warnings 0` — a warning fails the build   |
| `npm run preview`                                                     | Serve the built `dist/` locally                              |
| `npm run test:e2e`                                                    | Playwright, headless, starts the dev server itself           |
| `npx playwright test tests/e2e/responsive.spec.ts --project=chromium` | A single project, much faster while iterating                |

**`npm run test` does nothing useful.** It launches vitest, but there are zero
unit test files and `vite.config.ts` has no `test` block. Adding the first unit
test means adding vitest config (`test.environment: 'jsdom'`) plus jsdom and
testing-library first — see "Good first tasks".

---

## 4. How the site is put together

### Entry and routing

`src/main.tsx` → `src/App.tsx`. `App.tsx` owns the router, the global scroll
listener and the page shell.

| Route                | Page                                                      |
| -------------------- | --------------------------------------------------------- |
| `/`                  | `pages/Home.tsx`                                          |
| `/hr`                | `pages/HRPlatform.tsx`                                    |
| `/kpi`               | `pages/KPITracker.tsx`                                    |
| `/ai-persona`        | `pages/AIPersona.tsx`                                     |
| `/com-tracker`       | `pages/ComTracker.tsx`                                    |
| `/services`          | `pages/Services.tsx` — a 17-line stub                     |
| `/about`, `/contact` | Inline "Coming Soon" JSX inside `App.tsx`, not real pages |

**The nav swap is App-level state, not per-component.** `App.tsx` watches
`window.scrollY > 150` and renders `<Navbar isVisible={!showSideNav} />`
alongside `<SideNav isVisible={showSideNav} />`. Both are always mounted;
visibility is a prop. Changing the threshold means editing `App.tsx`, and the
e2e test asserts the swap has happened by 300px.

### Two kinds of page

**`Home.tsx` is thin** — an ordered list of ten landing sections. The order in
that file _is_ the visual order of the site:

```
HeroSection → SliderSection → PainPoint → TaxAdvantage → Expertise
→ Products → HowWeWork → Stats → ClientRetention → TaxBanner
```

**The four product pages are self-contained**, roughly 450–485 lines each, with
all their markup inline rather than split into components. `AIPersona` and
`ComTracker` are near-identical siblings — **a change to one usually belongs in
the other**, and the same is often true of all four. `HRPlatform` and
`KPITracker` each carry a co-located `.css`; the other two reuse
`HRPlatform.css`.

### Components

Grouped by role, with a barrel file per folder:

```
src/components/
├── layout/     Navbar, SideNav, Footer
├── landing/    the ten Home sections
└── ui/         reusable primitives
```

Import from the folder barrel — `import { HeroSection } from '../components/landing'`
— which is what most code does.

**The `ui` barrel is incomplete.** `AnimatedHeading`, `NeonBorder` and
`StarfieldButton` are not exported from `src/components/ui/index.ts` and get
imported by direct path instead. Do not copy that pattern: **add any new `ui`
component to the barrel.**

---

## 5. Styling — two systems coexist, only one is live

**1. Plain CSS, one file per component**, co-located and imported by the
component (`HeroSection.tsx` does `import './HeroSection.css'`). This is what
the entire landing page, layout and all four product pages use. **This is the
system you will be working in.**

**2. Tailwind**, used by `src/pages/Services.tsx` and nothing else, with a large
Material-style token palette in `tailwind.config.ts`.

These are **not reconciled, and the mismatch is a trap**:

- `tailwind.config.ts` defines a **light** palette (`background: #f0eee9`)
- `src/index.css` hard-sets a **dark** shell (`--bg-color: #030303`, white text)
- `docs/DESIGN.md` specifies a **third** palette (dark, blue-anchored, Space Grotesk)

**The live site is the dark one from `index.css`.** `index.html` only loads
Inter from Google Fonts — Lexend and Space Grotesk are referenced in config but
never actually loaded. Before any visual work, decide which system you are
following and say so in the PR. Do not assume the Tailwind tokens are live.

`docs/DESIGN.md` is the one design document that is real and project-specific
("The Monolith Engineer"). Read it before visual work. Its hard rules:

- No 1px borders for sectioning — shift the background colour instead
- No `rounded-full` or XL radii
- No pure black
- Glassmorphism for floating elements — there is a `.glass-panel` utility in `src/index.css`

### The rule that breaks the build if you ignore it

**Section root class names are the e2e test's selectors.**
`tests/e2e/responsive.spec.ts` asserts that `.hero-section`, `.slider-section`,
`.pain-point-section`, `.tax-advantage-section`, `.expertise-section`,
`.products-section`, `.how-we-work-section`, `.stats-section`,
`.client-retention-section`, `.tax-banner-section`, `.footer`,
`.navbar-container` and `.sidenav-container` are all present.

Rename one of those and CI goes red. If a rename is genuinely right, update the
spec in the same commit.

---

## 6. Animation and 3D

Four animation libraries are in play. This is historical, not a menu to pick
from:

| Library           | Used by                                                                  | Rule                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **framer-motion** | Most entrance animations, both nav components, `CountUp`, `TaxAdvantage` | **The default. Reach for this.**                                                                                                                  |
| **gsap**          | `components/ui/TextType.tsx` only                                        | Leave it; don't extend it elsewhere                                                                                                               |
| **animejs**       | `components/ui/AnimatedHeading.tsx` only                                 | Legacy. Do not reach for it without agreeing to consolidate first                                                                                 |
| **three**         | `components/ui/ColorBends.tsx` only                                      | A raw WebGL shader background with an imperative `useEffect` + `useRef` render loop — the one place in the codebase that is not declarative React |

`framer-motion` **and** the newer `motion` package are both in `dependencies`,
but **every source import is from `framer-motion`**. Keep it that way rather
than mixing the two.

### `MobileScrollVideo` — worth reading before you touch the product pages

`components/ui/MobileScrollVideo.tsx` replaces the scroll-scale hero treatment
on mobile for all four product pages. It is a good model for how
performance-sensitive scroll work should be written here:

- The scale transform is driven by `requestAnimationFrame` + `IntersectionObserver`
  and written straight to `style.transform` — **no React state updates on scroll**,
  so scrolling never triggers a re-render
- The preview video pauses off-screen, in hidden tabs, and while the modal is open
- `prefers-reduced-motion` is respected
- The full video opens in a native `<dialog>` that sits outside the transformed surface

Only `/hr` currently has a video wired up. The other three pass an empty
`youtubeVideoId` and render a disabled "Video coming soon" trigger until assets
arrive.

---

## 7. SEO is currently inert

`components/SEO.tsx` renders `react-helmet-async`'s `<Helmet>`, but **nothing
wraps the app in `<HelmetProvider>`** — there are zero occurrences in `src/`. So
the `<SEO>` usage on `Services.tsx` has no effect at all. If you are asked to do
anything with page titles or meta tags, fix the provider in `main.tsx` first,
otherwise you will spend an hour wondering why nothing changes.

---

## 8. Daily workflow

### Branch

Base off `main` — **this repo has no `dev` branch**, unlike other MADLABS repos.

```bash
git checkout main
git pull
git checkout -b feature/short-description
```

Prefixes: `feature/`, `fix/`, `chore/`, `docs/`, `refactor/`, `test/`.

### Commit

Conventional Commits, enforced by commitlint via the `commit-msg` hook:

```
feat(hero): add typewriter animation to the mobile title
fix(navbar): stop the side nav flickering at the scroll threshold
chore(deps): bump vite to 6.4.3
docs(onboarding): add the developer guide
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.

The `pre-commit` hook runs `lint-staged`, which runs
`eslint --fix --max-warnings 0` over staged TypeScript and then
`prettier --write`. If the commit is rejected, read the output — it is telling
you about a real lint error, not being fussy.

Prettier settings: single quotes, semicolons, trailing commas, print width 100.

### Before you push

Run what CI will run. It takes about a minute and saves a round trip:

```bash
npm run lint
npm run build
npm run test:e2e
```

### Open the pull request

```bash
git push web feature/short-description      # or: git push origin ... on a fresh clone
gh pr create --base main
```

Fill in `.github/PULL_REQUEST_TEMPLATE.md`. Ignore its "Unit tests" and
"Integration tests" checkboxes — neither exists here. Tick manual testing and
say what you actually checked, including **which viewports**, since most of this
site's complexity is responsive.

### What has to go green

`main` is protected. Three checks are **required**, and the merge button stays
disabled until all three pass:

| Check                   | What it does                                     |
| ----------------------- | ------------------------------------------------ |
| `build-and-test (20.x)` | `npm ci` → lint → typecheck + build → Playwright |
| `scan`                  | gitleaks secret scan over the working tree       |
| `Cloudflare Pages`      | The real production build                        |

On top of that: **one approving review from a code owner**
(`@Mad-marketing-git/tech-leads`). You cannot approve your own PR, and another
developer without code-owner status cannot approve it for you. Stale approvals
are dismissed when you push, and all review conversations must be resolved.

Keep PRs small — under 100 lines is ideal, over 300 should usually be split.

### After the merge

Cloudflare Pages deploys `main` automatically. Nothing manual to do. To confirm
your change is actually live rather than trusting the green tick:

```bash
npm run build
grep -o 'assets/index-[A-Za-z0-9_-]*\.js' dist/index.html    # local bundle hash
curl -s https://madlabs.lk | grep -o 'assets/index-[A-Za-z0-9_-]*\.js'
```

Matching hashes mean the deploy landed.

---

## 9. Things that will bite you

1. **`npm run test` is a no-op.** Zero unit tests exist. Use `npm run test:e2e`.
2. **Playwright needs real Chrome**, not the bundled Chromium. Both projects pin
   `channel: 'chrome'`.
3. **The first `npm run test:e2e` of a session can time out** while Vite does its
   cold transform. Re-run before you believe a failure.
4. **Renaming a section's root CSS class breaks the e2e suite.** See §5.
5. **`npm install` before your first commit**, or the git hooks are not wired and
   your bad commit sails through to the PR.
6. **Two remotes.** See §2. Check for the Cloudflare Pages check on your PR.
7. **The path alias `@/*` → `src/*` is configured but unused.** Every existing
   import is relative. Do not introduce it piecemeal.
8. **`AIPersona` and `ComTracker` are near-duplicates.** Fixing one and not the
   other is the most common review comment on this repo.
9. **The bundle is already over 1 MB** (~354 kB gzipped) and Vite warns about it
   on every build. That warning is pre-existing — do not treat it as something
   your PR broke, but do not make it meaningfully worse either.
10. **TypeScript is `strict`.** No `any`, no `@ts-ignore`. Use `unknown` with a
    type guard. Components are typed `React.FC<Props>` with an exported or local
    `interface`.

---

## 10. Good first tasks

Real, useful work that exists in the repo today, roughly easiest first:

1. **Add the missing `ui` barrel exports** — `AnimatedHeading`, `NeonBorder`,
   `StarfieldButton`, and switch their direct-path imports over. Small, safe,
   touches several files.
2. **Wrap the app in `<HelmetProvider>`** in `main.tsx` so `components/SEO.tsx`
   actually works, then add real titles and meta descriptions to the four
   product pages.
3. **Build real `/about` and `/contact` pages** to replace the inline "Coming
   Soon" JSX in `App.tsx`.
4. **Flesh out `Services.tsx`**, which is a 17-line stub — and decide, with the
   Tech Lead, whether it converts to the plain-CSS system like everything else.
5. **Stand up unit testing**: add a `test` block to `vite.config.ts` with
   `environment: 'jsdom'`, install jsdom and testing-library, and write the
   first component test. This unblocks a lot.
6. **Code-split the bundle** with dynamic `import()` on the four product pages,
   which are the obvious split points.

Pick one, agree it with the Tech Lead, and pair on the first PR.

---

## 11. Who to ask

| Topic                                                 | Who                                                         |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| Code review, architecture, anything in this guide     | `@Mad-marketing-git/tech-leads` — a3eeth, Theekshana-Gimhan |
| Repository access, branch protection, deploy settings | Tech Lead (admin)                                           |
| Design intent, palette, typography                    | Tech Lead, with `docs/DESIGN.md` as the reference           |

When something in this repo contradicts something else, ask rather than guess —
as §1 explains, a fair amount of the documentation here describes a project that
does not exist. If you find another instance of that, add it to §1 in your next
PR.
