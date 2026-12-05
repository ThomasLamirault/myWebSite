# Personal Showcase Specification (`myWebSite`)

## 1. Purpose & Scope

This repository hosts the personal website of **Thomas Lamirault** and serves as an end-to-end testbed for **SoFa** (Thomas's Software Factory).

- **Automation boundary (v1)**: Automation applies strictly to the software delivery lifecycle via SoFa (specification → implementation → automated verification → Vercel deployment). All editorial content lives statically as typed data in this repository (see [ADR-0001](./adr/0001-repository-owned-static-content.md)).
- **Language (v1)**: English only. Keep all display copy isolated in typed content modules so internationalization can be added later without refactoring UI components.
- **Domain terminology**: Follow [GLOSSARY.md](../GLOSSARY.md) consistently in code, types, tests, and documentation (`Chapter`, `SoFa`, `Career Milestone`, `Factory Scene`, `Game Credit`, `Patronage Pillar`).

## 2. Architecture & Technical Stack

- **Framework**: Next.js (App Router, latest stable), React, TypeScript (`strict: true`).
- **Styling**: Tailwind CSS.
- **Animation**: Motion (`motion/react`) + CSS animations for code-authored SVG scenes (see [ADR-0002](./adr/0002-code-authored-animated-svgs.md)).
- **Package manager**: `npm` (standard lockfile, no extra tooling dependencies).
- **Hosting**: Vercel via Git integration (PR previews + automatic production deploy from `main` to default `*.vercel.app` URL; custom domain may be connected later without code changes).
- **Privacy & SEO**:
  - Full Next.js Metadata API (`title`, `description`, OpenGraph, Twitter card) with a clean static or generated OpenGraph image (`app/opengraph-image.tsx` or static asset).
  - Zero third-party analytics, tracking scripts, or cookie banners in v1.

### Recommended Repository Layout

```text
/
├── GLOSSARY.md
├── docs/
│   ├── SPEC.md
│   └── adr/
│       ├── 0001-repository-owned-static-content.md
│       └── 0002-code-authored-animated-svgs.md
├── src/
│   ├── app/                  # Next.js App Router (layout, page, globals, opengraph-image)
│   ├── content/              # Typed static content modules for the 4 Chapters
│   └── components/
│       ├── navigation/       # Adaptive floating Chapter navigation
│       ├── chapters/         # ProfileChapter, SoFaChapter, GameCreditsChapter, PatronageChapter
│       └── scenes/           # Code-authored animated SVG scenes (FactoryScene, GameCreditsMotifs)
├── tests/
│   ├── unit/                 # Vitest + React Testing Library tests
│   └── e2e/                  # Playwright desktop + mobile E2E tests
└── .github/workflows/ci.yml  # Lint, typecheck, unit tests, build, Playwright E2E
```

## 3. Navigation, Visual Arc & Motion Rules

The site is a **single-page showcase (one-pager)** composed of four full-viewport **Chapters** (`#profile`, `#sofa`, `#credits`, `#patronage`).

### Visual Progression Across Chapters

| Order | Chapter | Visual Theme | Palette Direction |
| :--- | :--- | :--- | :--- |
| 1 | **Profile** (`#profile`) | Light editorial minimalism | Off-white canvas, deep slate ink, refined editorial typography, subtle navy or emerald accent |
| 2 | **SoFa** (`#sofa`) | Dark tech workshop / blueprint | Deep charcoal/navy canvas, warm central spotlight on the sofa, glowing cyan/amber/green robot status accents |
| 3 | **Game Credits** (`#credits`) | Dark modern arcade / console HUD | Deep indigo/midnight canvas, neon magenta/cyan/gold accents, subtle HUD & pixel motifs |
| 4 | **Patronage** (`#patronage`) | Bright pop / neo-brutalist | Vibrant warm yellow/cream canvas, crisp black borders, hard offset shadows, coral/electric accents |

### Scroll & Navigation Behavior

- **Free natural scrolling**: Do **not** use forced CSS `scroll-snap` (it degrades usability on mobile and when a Chapter exceeds `100vh`).
- **Distinct visual transitions**: Use clear visual dividers/gradient transitions and viewport-triggered reveal animations between Chapters.
- **Adaptive floating navigation**: A compact, unobtrusive floating pill/bar with anchor links to the 4 Chapters (`Profile`, `SoFa`, `Credits`, `Support`) that tracks the active Chapter via `IntersectionObserver` and adapts its surface/text contrast to stay legible on both light and dark Chapters.
- **Accessibility & Reduced Motion**:
  - Strictly honor `prefers-reduced-motion: reduce` (using Motion's reduced-motion configuration and CSS `@media (prefers-reduced-motion: reduce)`). When reduced motion is active, disable continuous/parallax/entrance movement and render a balanced, legible static composition while keeping interactive controls functional.
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`), keyboard focus outlines, and WCAG AA contrast across all four palettes.
  - All external links must open cleanly with `target="_blank"` and `rel="noopener noreferrer"`.

## 4. Chapter Specifications & Real Content

### Chapter 1 — Profile (`#profile`)

- **Role**: Site hero and sober, executive-ready professional summary linking to LinkedIn.
- **External CTA**: `https://www.linkedin.com/in/thomas-lamirault/`
- **Layout**:
  1. **Editorial Hero**: Name, headline, concise summary (2–3 sentences), primary CTA to LinkedIn, and a secondary anchor CTA to explore the Chapters below.
  2. **Core Expertise** (4 concise pillars):
     - *Internal Developer Platforms & Cloud* — Kubernetes-managed services, API Gateways, managed databases, AWS, Helm, and developer experience at scale.
     - *Engineering Leadership* — Leading and coaching managers, architects, and 40+ engineers across local and distributed teams.
     - *Real-Time Big Data & Architecture* — Designing distributed backend and streaming systems (Kafka, Flink, Hadoop/Cloudera, Elasticsearch).
     - *Polyglot Engineering* — Hands-on background across Java, Go, C/C++, C#, and Python.
  3. **Synthesized Career Milestones Timeline** (concise, scannable highlights — not a multi-page CV):
     - **Ubisoft** — *Associate Director* (`Apr 2023 – Present`, Paris): Owns part of Ubisoft's internal developer platform; leads Kubernetes-managed services for game server and web infrastructure; coaches IT Managers; drives API Gateway, Managed Database, and Developer Experience transformations.
     - **Ubisoft** — *IT Manager* (`Oct 2021 – Jun 2023`, Paris): Led 40+ engineers across 5 locations (Developer Platform & Tools, DevOps/TechOps, MSSQL, Oracle); directed shared enterprise platforms and an AWS/Kubernetes/Helm/React cloud modernization program.
     - **Ubisoft** — *Architect Team Lead* (`Jan 2021 – Sep 2021`, Paris): Built the enterprise architecture team and shaped modernization strategy across frontend, backend, infrastructure, and data.
     - **BlaBlaCar** — *Engineering Manager & Data Software Architect* (`May 2017 – Jan 2021`, Paris): Led the Edges Platform team driving API-centric SOA tooling and developer experience; architected the big data cluster, lineage, and analytics tooling for BI/Intel teams.
     - **Bouygues Telecom** — *Software Architect Big Data* (`May 2016 – May 2017`, Paris): Designed and deployed high-volume real-time Java/Apache Flink applications on Cloudera/Hadoop, Kafka, Elasticsearch, and HBase.
     - **Ericsson** — *Solution Architect & Software Engineer* (`Feb 2012 – May 2016`, Massy): Real-time telecom Big Data architecture (Flink/Kafka/Hadoop), HLD/LLD consulting, billing system migrations, and CI tooling.
     - **Logica** — *Software Engineer & Analyst* (`Jun 2007 – Feb 2012`): Telecom billing systems (Oracle BRM, C/C++) and J2EE enterprise applications.
  4. **Education (compact single-line / subtle metadata)**:
     - *CNAM (Conservatoire National des Arts et Métiers)* — Engineering Degree in Computer Science (AISL), 2016.
     - *IUT Belfort-Montbéliard* — Licence Pro SIL, 2006–2007.
- **Bio copy**:
  > Associate Director at Ubisoft and engineering leader with 8+ years of experience building and coaching diverse teams of engineers, solution architects, and engineering managers. Specialized in internal developer platforms, distributed backend services, and real-time Big Data architecture.

---

### Chapter 2 — SoFa (`#sofa`)

- **Role**: Visual centerpiece promoting **SoFa** and demonstrating the site's meta-story.
- **External CTA**: `https://github.com/ThomasLamirault/sofa`
- **Headline & Pitch**:
  - Title: **SoFa**
  - Subtitle / Tagline: *"Software factory — fully automated software engineering end to end, with human in control."*
  - Meta badge: *"This very website is built, tested, and shipped by SoFa."*
- **The Factory Scene (Code-Authored Animated SVG)**:
  - **Centerpiece**: A cozy, warmly lit sofa in the middle of a dark high-tech workshop, with a stylized avatar of Thomas sitting relaxed on the sofa: **brunette hair, wearing glasses, holding a warm coffee mug**, calmly overseeing the factory.
  - **Autonomous Robots**: Stylized industrial/agent robots positioned around the sofa executing four visual stages along a pipeline conveyor/hud:
    1. `Spec` — Reading/scanning blueprints
    2. `Code` — Assembling/welding code blocks with subtle sparks
    3. `Test` — Running verification checks with green checkmarks
    4. `Deploy` — Launching a live package/rocket pulse to production
  - **Interactivity**:
    - Continuous smooth ambient loop by default (paused cleanly under `prefers-reduced-motion`).
    - Clicking any pipeline stage (`Spec`, `Code`, `Test`, `Deploy`) highlights that stage's robot and displays a concise status caption.
    - A **"Trigger Build"** button initiates a deterministic animated run through `Spec → Code → Test → Deploy`, updating a playful terminal/status readout until it reaches a green `Deployed to Vercel ✓` state (must be keyboard-accessible and assertable in Playwright E2E tests).
- **3 Key Pillars**:
  1. **End-to-End Automation** — From specification to code, automated tests, and production deployment.
  2. **Human in Control** — You set the intent, validate key decisions, and stay in command—even from the sofa.
  3. **Self-Proving Factory** — This very website is built, verified, and shipped by SoFa.

---

### Chapter 3 — Game Credits (`#credits`)

- **Role**: Video-game-themed showcase of Thomas's official MobyGames credits.
- **External CTA**: `https://www.mobygames.com/person/1995926/thomas-lamirault/` (Moby ID `1995926`)
- **Visual Direction**:
  - Modern arcade / console HUD aesthetic with original code-authored SVG gaming animations (subtle scanline/grid glow, animated pixel/geometric particles, trophy/achievement badges, arcade selection frame on card hover/focus).
  - **Copyright constraint**: Do **not** embed copyrighted official game box art or screenshots. Every card uses bespoke original SVG thematic artwork (e.g., stealth/blade-inspired geometric crest for *Assassin's Creed: Shadows*, maritime/compass-inspired geometric crest for *Skull and Bones*).
  - **No filter/search bar**: With two flagship AAA credits, present a balanced, prominent two-card showcase rather than unnecessary filter controls.
- **Game Credits Data**:
  1. **Assassin's Creed: Shadows**
     - Also known as: *Assassin's Creed: Codename Red*
     - Release Year: `2025`
     - Publisher / Studio: `Ubisoft` (Lead developer: `Ubisoft Quebec`)
     - Credited Role: `Credited Contributor — Ubisoft`
     - MobyGames Game ID: `239204`
  2. **Skull and Bones**
     - Release Year: `2024`
     - Publisher / Studio: `Ubisoft` (Lead developer: `Ubisoft Singapore`)
     - Credited Role: `Credited Contributor — Ubisoft`

---

### Chapter 4 — Patronage (`#patronage`)

- **Role**: High-energy, colorful pop finale inviting visitors to support Thomas on Patreon, followed by a minimal footer.
- **External CTA**: `https://www.patreon.com/c/ThomasLamirault`
- **Visual Direction**:
  - Neo-brutalist / pop-art aesthetic: vibrant warm canvas, bold black outlines, crisp hard offset shadows, playful floating stickers/confetti/badge micro-animations on hover/focus (disabled under `prefers-reduced-motion`).
- **Headline & Pitch**:
  - Title: **Support the Craft**
  - Pitch: *"Help me keep building SoFa and video games."*
- **3 Patronage Pillars** (explicitly detached from fixed pricing tiers so the site never drifts out of sync with Patreon):
  1. **Open-Source SoFa** — Funding ongoing work on automated software engineering tools.
  2. **Indie Video Games** — Supporting personal video game creation and prototypes.
  3. **Building in Public** — Sharing architecture insights, experiments, and demos along the way.
- **Primary CTA**: Bold, high-contrast button linking directly to `https://www.patreon.com/c/ThomasLamirault`.
- **Minimal Footer**:
  - Direct links to LinkedIn, GitHub (`SoFa`), MobyGames, and Patreon.
  - Copyright (`© Thomas Lamirault`) + subtle attribution: *"Built & shipped by SoFa."*

## 5. Quality Gates, Testing & CI/CD

### Required `package.json` Scripts

- `npm run lint` — ESLint + Prettier formatting verification.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run test` — Unit & component tests via **Vitest** + **React Testing Library**.
- `npm run build` — Production Next.js build (`next build`).
- `npm run test:e2e` — End-to-end tests via **Playwright** (Chromium).

### Minimum Test Coverage Requirements

1. **Unit / Component Tests (Vitest + RTL)**:
   - Content data integrity (all 4 Chapters populated, valid HTTPS external URLs, required Career Milestones and Game Credits present).
   - `FactoryScene` interactive behavior (stage selection updates caption; clicking "Trigger Build" transitions through stages to the completed state).
   - Floating navigation renders all 4 Chapter anchors and updates active state cleanly.
2. **End-to-End Tests (Playwright — Desktop `1440×900` & Mobile `390×844`)**:
   - Page loads with zero console errors and zero uncaught page errors.
   - All 4 Chapters render and are reachable via the floating navigation bar.
   - All 4 external profile/platform links (LinkedIn, GitHub SoFa, MobyGames, Patreon) exist with exact expected `href` values and `rel="noopener noreferrer"`.
   - Interactive "Trigger Build" flow in the SoFa Factory Scene executes and reaches the green deployed state.
   - No horizontal viewport overflow on mobile or desktop (`scrollWidth <= clientWidth`).
   - Reduced-motion emulation (`reducedMotion: 'reduce'`) renders cleanly without breaking interactive controls.

### CI & Deployment

- **GitHub Actions (`.github/workflows/ci.yml`)**: Runs on every pull request and push to `main`:
  1. `npm ci`
  2. `npm run lint`
  3. `npm run typecheck`
  4. `npm run test`
  5. `npm run build`
  6. Install Chromium for Playwright & run `npm run test:e2e` against the production build (`next start`).
- **Vercel**: Connected via GitHub integration for automatic PR preview deployments and production deployments on merge to `main`.

## 6. Acceptance Criteria (Definition of Done for SoFa)

- [ ] All four Chapters (`Profile`, `SoFa`, `Game Credits`, `Patronage`) render with distinct visual identities matching the Light → Dark Tech → Dark Arcade → Bright Pop arc.
- [ ] All real content from Section 4 is rendered accurately in English with zero placeholder or `TODO` copy.
- [ ] The Factory Scene depicts the brunette avatar with glasses and a coffee mug on the sofa surrounded by animated robots executing `Spec → Code → Test → Deploy`, with a working "Trigger Build" interaction.
- [ ] No copyrighted game box art is included; Game Credits use original SVG motifs.
- [ ] `prefers-reduced-motion` is respected across all animations.
- [ ] `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e` all pass locally and in `.github/workflows/ci.yml`.
- [ ] Application builds cleanly for Vercel deployment with valid SEO & OpenGraph metadata and zero analytics/tracking.
