# Contributing

**Read [`docs/onboarding/DEVELOPER_GUIDE.md`](docs/onboarding/DEVELOPER_GUIDE.md) first.**
This file is the short version.

This file previously carried the org-wide MADLABS contribution standard, which
mandated a test-first cycle with unit and integration tests scoping `companyId`.
That describes a full-stack service. This repository is a client-only React SPA
with no backend, no database and — so far — no unit tests, so that process does
not apply here. What follows is what actually applies.

---

## Setup

Node 20 LTS and a real Google Chrome install. Then:

```bash
npm install     # not npm ci — the prepare script wires the git hooks
npm run dev
```

Verify the hooks are live, or your commits will silently skip both the linter
and the commit-message check:

```bash
git config --get core.hooksPath     # want: .husky
```

---

## Branch

Base off `main`. **This repo has no `dev` branch**, unlike other MADLABS repos.

| Prefix      | Purpose                                |
| ----------- | -------------------------------------- |
| `feature/`  | New features                           |
| `fix/`      | Bug fixes                              |
| `chore/`    | Tooling, dependencies, maintenance     |
| `docs/`     | Documentation                          |
| `refactor/` | Restructuring with no behaviour change |
| `test/`     | Adding or updating tests               |

---

## Commit

[Conventional Commits](https://www.conventionalcommits.org/), enforced by
commitlint through the `commit-msg` hook:

```
feat(hero): add typewriter animation to the mobile title
fix(navbar): stop the side nav flickering at the scroll threshold
chore(deps): bump vite to 6.4.3
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.

The `pre-commit` hook runs `lint-staged`: `eslint --fix --max-warnings 0` over
staged TypeScript, then `prettier --write`.

---

## Before you push

Run what CI runs:

```bash
npm run lint
npm run build
npm run test:e2e
```

---

## Pull request

Fill in [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md).
Ignore its unit-test and integration-test checkboxes — neither exists here. Say
what you tested manually, **including which viewports**, since most of this
site's complexity is responsive.

Three checks are required before the merge button unlocks:

| Check                   | What it does                                     |
| ----------------------- | ------------------------------------------------ |
| `build-and-test (20.x)` | `npm ci` → lint → typecheck + build → Playwright |
| `scan`                  | gitleaks secret scan                             |
| `Cloudflare Pages`      | The real production build                        |

Plus **one approving review from a code owner** (`@Mad-marketing-git/tech-leads`).
You cannot approve your own PR. Stale approvals are dismissed on push, and all
review conversations must be resolved.

Keep PRs small — under 100 lines is ideal, over 300 should usually be split.

---

## Code style

- TypeScript is `strict`. No `any`, no `@ts-ignore` — use `unknown` with a type guard.
- Functional components only, typed `React.FC<Props>` with an exported or local `interface`.
- Prettier: single quotes, semicolons, trailing commas, print width 100.
- Plain CSS, one file per component, co-located. Don't reach for Tailwind without agreeing it first — see the guide's styling section.
- **Do not rename a section's root CSS class** without updating `tests/e2e/responsive.spec.ts` in the same commit. Those class names are the test's selectors.

---

## Reporting issues

Use the [bug report](.github/ISSUE_TEMPLATE/bug_report.md) or
[feature request](.github/ISSUE_TEMPLATE/feature_request.md) template.

Questions go to the Tech Leads: `@Mad-marketing-git/tech-leads`.
