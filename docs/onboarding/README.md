# Onboarding

## Start here

**→ [Developer Guide](./DEVELOPER_GUIDE.md)** — setup, architecture, styling,
workflow, and the traps specific to this repository. Read it before writing any
code.

This file used to carry the generic MADLABS onboarding checklist, which pointed
at a `.env` file nothing reads, BRD/PRD/API documents that were empty templates,
and a test suite that does not exist. Those template files have since been
deleted from the repo. The checklist below is the real one.

---

## Checklist

### Day 1 — Access and environment

- [ ] Get write access to `Mad-marketing-git/madlabs-web` from the Tech Lead
- [ ] Get added to the team communication channel
- [ ] Install **Node 20 LTS** and **Google Chrome** (Playwright pins `channel: 'chrome'`)
- [ ] Clone the repo, run `npm install`, then `npm run dev` — the site is on port 5173
- [ ] Confirm the git hooks are wired: `git config --get core.hooksPath` returns `.husky`
- [ ] Confirm you are pointed at the right remote: `git status -sb | head -1` shows `web/main` or `origin/main` on a fresh single-remote clone — see [Developer Guide §2](./DEVELOPER_GUIDE.md#2-before-you-start)

There is no `.env` to configure. Nothing in `src/` reads an environment
variable.

### Day 1–2 — Project context

- [ ] Read the [Developer Guide](./DEVELOPER_GUIDE.md) end to end
- [ ] Read [`docs/DESIGN.md`](../DESIGN.md) — the real, project-specific design system
- [ ] Read the root [`CLAUDE.md`](../../CLAUDE.md) — the same orientation written for coding agents
- [ ] Browse the live site at https://madlabs.lk alongside `src/pages/Home.tsx`, which lists the ten landing sections in visual order
- [ ] Open the four product pages (`/hr`, `/kpi`, `/ai-persona`, `/com-tracker`) on a phone viewport as well as desktop

`README.md` and `CONTRIBUTING.md` are accurate as of this guide — the template
boilerplate they used to carry has been removed. [Developer Guide §1](./DEVELOPER_GUIDE.md#1-what-this-project-is--and-what-it-is-not)
lists what is still worth treating with care.

### Day 2–3 — Technical deep dive

- [ ] Run the checks CI runs: `npm run lint`, `npm run build`, `npm run test:e2e`
- [ ] Read `src/App.tsx` — it owns the router, the scroll listener and the nav swap
- [ ] Read `src/components/ui/MobileScrollVideo.tsx` as the model for scroll-driven work
- [ ] Read `tests/e2e/responsive.spec.ts` and understand why section root class names cannot be renamed casually
- [ ] Make a trivial change on a branch and open a PR to see the three required checks run

### Day 3–5 — First contribution

- [ ] Pick one of the [good first tasks](./DEVELOPER_GUIDE.md#10-good-first-tasks) and agree it with the Tech Lead
- [ ] Pair on the first PR
- [ ] Get it reviewed by a code owner and merged

---

## Key contacts

| Role                        | Who                                                         |
| --------------------------- | ----------------------------------------------------------- |
| Tech Leads / code owners    | `@Mad-marketing-git/tech-leads` — a3eeth, Theekshana-Gimhan |
| Repository and deploy admin | Tech Lead                                                   |

## Useful links

| Resource        | Link                                                                  |
| --------------- | --------------------------------------------------------------------- |
| Repository      | https://github.com/Mad-marketing-git/madlabs-web                      |
| Production site | https://madlabs.lk                                                    |
| Deploys         | Cloudflare Pages project `madlabs-web` — automatic on merge to `main` |
| Design system   | [`docs/DESIGN.md`](../DESIGN.md)                                      |
