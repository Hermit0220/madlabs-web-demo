# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

### Added
- Nothing pending.

### Changed
- Nothing pending.

---

## [0.3.0] — 2026-09-14

### Added
- **Simpala HR Platform page** (`/hr`) — Full product showcase page with:
  - Scroll-scale hero video animation (Antigravity Google-style zoom effect)
  - Wavy infinite icon slider with wave offset CSS animation
  - Discovery Explorer — 6-topic tabbed accordion with fully dynamic, topic-specific card sets
  - Product Snapshot bento grid with hover-activated NeonBorder effects
  - Reusable scroll-animated Workflow timeline (shares `HowWeWork` component)
- **Discovery Explorer content** — 18 cards across 6 topics, each with bulleted expanded content sourced from the MAD Labs HR Solution document
  - Topics: The problem, The data & security, The hierarchy, Speed & reliability, The competition, Growth
- **Video assets** integrated into hero sections:
  - `landing-hero-video.mp4` — Purple glass pyramid loop for the main landing page hero background
  - `hr-hero-video.mp4` — Simpala HR product showcase hero video
- **Simpala HR product link** — Clicking the SIMPALA HR panel in the Products accordion navigates to `/hr` with scroll reset
- **Route-aware SideNav** — Navigation links adapt based on current route (`/` vs `/hr`)

### Changed
- **HeroSection** — Replaced static `hero-bg.png` image with a looping `<video>` background element
- **HowWeWork component** — Refactored to accept `title`, `steps[]`, and `buttonLabel` props, making it fully reusable across pages
- **SideNav** — Moved from left-center vertical pill to **bottom-center horizontal pill**; expands horizontally on hover; links no longer use `writing-mode: vertical-rl`
- **Discovery Explorer** — Cards are now fully dynamic per topic; selecting a new tab replaces the card set and resets accordion state; expanded content renders as a bulleted list (`<ul>`) inside the card body
- **Products component** — Added `link` property to Product interface; SIMPALA HR uses `useNavigate` to route to `/hr` on click

### Fixed
- NeonBorder alignment — Neon border now matches the bento card border exactly by using a `.hr-neon-wrapper` container with `position: absolute; inset: 0` inside a `position: relative` card
- Infinite slider loop — Slider now uses 8 groups to ensure visual density is maintained at the `-50%` translateX loop point
- Discovery Explorer bug — Fixed cards remaining stuck on "The problem" content when switching topics; each topic now has its own isolated card array
- Hero video placeholder height — Fixed CSS typo `6 00px` → `600px`
- Down arrow button background — Removed unintended white background from hero arrow button

### Removed
- Static `hero-bg.png` usage in `HeroSection` (replaced by video)
- Hardcoded `questions` array in Discovery Explorer (replaced by `discoveryContent` topic map)
- Right-side contextual panel in Discovery Explorer (simplified to single-panel accordion layout)
- Temporary "Go to HR Platform Page →" debug link from `Home.tsx`

---

## [0.2.0] — 2026-09-09

### Added
- **Navbar** and **SideNav** components with route-aware link switching
- **App.tsx** routing for `/`, `/hr`, `/services`, `/about`, `/contact`
- **NeonBorder** UI component with configurable `rounded` and `borderSize` props
- **StarfieldButton** UI component with configurable `label`, `padding`, `rounded`, `font`, and `forceActive` props
- Initial landing page sections: HeroSection, SliderSection, PainPoint, TaxAdvantage, Expertise, Products, HowWeWork, Stats, ClientRetention, TaxBanner

### Changed
- Project initialized from MADLABS master template and converted to React + Vite marketing website

---

## [0.1.0] — 2026-09-08

### Added
- Initial project setup from `madlabs-saas-template`
- React 18 + TypeScript + Vite configuration
- Component structure scaffolded under `src/components/` and `src/pages/`
- Business Requirements Document (BRD) template
- Product Requirements Document (PRD) template
- Functional Specification Document (FSD) template
- Software Design Document (SDD) template
- API Documentation template
- Deployment Guide template
- Test Strategy template
- Security & Compliance template
- Architecture Decision Records (ADR) folder and template
- Runbooks folder and guide
- Onboarding documentation
- Meeting notes folder and template
- Scripts folder and conventions
- Infrastructure folder and guide
- GitHub Issue and Pull Request templates
- Contributing guidelines
- Security policy

---

<!--
## Template for new releases:

## [X.Y.Z] — YYYY-MM-DD

### Added
- New features

### Changed
- Changes to existing features

### Deprecated
- Features that will be removed in upcoming releases

### Removed
- Features that have been removed

### Fixed
- Bug fixes

### Security
- Vulnerability fixes
-->
