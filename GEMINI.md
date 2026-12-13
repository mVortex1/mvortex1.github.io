# Personal Website — Project Brief & Context

## Purpose & Audience
- **Owner:** 4th-year MPhys Theoretical Physics student.
- **Primary Goals:**
  1. **Academic CV & Research Presence:** Credible, clean living CV for PhD applications, supervisors, and academic contacts (research interests, MPhys project/thesis, downloadable PDF CV).
  2. **Technical Showcase / Income:** Highlight programming, computational, and technical projects to attract freelance work, tutoring, internships, or technical roles.
- **Contact & Privacy:**
  - Use placeholder name **Vortex** for now.
  - Primary contact email: `jazibimran11@gmail.com` (no bloated contact backend or tacky "Available for work" banner).

## Visual Design & Aesthetic
- **Tone:** Matter-of-fact, lean, direct, zero marketing fluff — grounded and human, avoiding generic AI-portfolio tropes (no gridded backgrounds, no `01 //` numbered headings, no glowing status dots, no SaaS pill badges, no heavy boxed cards).
- **Palette:** **True carbon black** (`#0a0a0a`) with **signal orange** (`#f05a1a`) accent and warm paper off-white (`#ededeb`) text — zero blue tint anywhere.
- **Look & Feel:** Clean editorial index aesthetic:
  - Homepage is a focused, centered **directory menu** (title, one-line bio, hairline-ruled index rows for Projects, Writeups, and CV, plus quiet email/GitHub links — no redundant top navbar on home).
  - Editorial typography pairing `Newsreader` (serif display titles) + `IBM Plex Sans` (body) + `JetBrains Mono` (metadata, dates, links).
  - Inner pages (`/projects`, `/writeups`, `/cv`) use horizontal rules and clean document hierarchy instead of boxed cards.

## Tech Stack
- **Avoid heavy SPA framework churn** (no Next.js / full React SPA bloat), while still allowing interactive experiments and rich Markdown + LaTeX writeups.
- **Stack:** **Astro** (static output mode)
  - Ships zero JS by default (fast, lean static HTML/CSS).
  - First-class **Markdown / MDX + LaTeX** (`remark-math` + `rehype-katex`) for physics writeups and derivations.
  - Normal HTML/CSS authoring in `.astro` components, with easy opt-in interactivity (`<script>` / Canvas / isolated islands) when needed.
- **Dev environment:** Managed via local `flake.nix` + `.envrc` (`use flake`) with `direnv` + `nix-direnv` (`nodejs_22`, `pnpm`).

## Hosting & Domain
- **Hosting:** **GitHub Pages** (free static hosting), auto-deployed on every push to `main` via `.github/workflows/deploy.yml`.
- **Repository:** `mVortex1/mvortex1.github.io` (`https://mvortex1.github.io/`).
- **Workflow:** Always commit and push changes to `origin main` (`git@github.com:mVortex1/mvortex1.github.io.git`) after making updates so the live site stays in sync.
- **Domain:** None yet (can attach a custom domain to GitHub Pages later for free).

## Sections
- **Homepage (`/`):** Minimal directory menu (`Vortex`, one-line bio, index links to `Projects`, `Writeups`, `Curriculum Vitae`, plus `jazibimran11@gmail.com` and GitHub).
- **Projects (`/projects`):** Clean index rows from `src/data/projects.ts` with summary, tags, and links.
- **Writeups (`/writeups`):** Markdown/MDX + LaTeX (KaTeX) articles in `src/content/writeups/`.
- **CV (`/cv`):** Dedicated editorial document CV with education, research/experience, technical skills, and print/PDF support.

## Decisions
- [x] Theme & identity: True black `#0a0a0a` + signal orange `#f05a1a` + warm paper white `#ededeb`; `Newsreader` + `IBM Plex Sans` + `JetBrains Mono`; placeholder name `Vortex`; email `jazibimran11@gmail.com`.
- [x] Homepage structure: Focused directory/menu page rather than a SaaS landing page.
- [x] Stack: Astro (static + KaTeX + MDX) via `flake.nix` (`nodejs_22`, `pnpm`).
- [x] Hosting: GitHub Pages (`https://mvortex1.github.io/`) with GitHub Actions auto-deploy on push to `main`.
