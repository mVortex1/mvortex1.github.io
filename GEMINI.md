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
- **Tone:** Matter-of-fact, lean, direct, zero marketing fluff — grounded and human, avoiding generic AI-portfolio tropes (no gridded backgrounds, no `01 //` numbered headings, no glowing status dots, no heavy boxed hero cards).
- **Palette:** **Dark theme** (solid dark charcoal `#0b0e14`) with **cobalt blue** (`#2b63f6`) accent and crisp high-contrast off-white text.
- **Look & Feel:** Super sleek, fast, and responsive with a subtle **retro-modern** edge:
  - Blocky, tactile buttons (crisp borders, minimal radius, subtle hover/active press states).
  - Clean layout, high contrast, readable typography (`IBM Plex Sans` paired with `JetBrains Mono` for metadata, tags, dates, and buttons).
  - Room for interactive physics/code demos in project/writeup pages when needed.

## Tech Stack
- **Avoid heavy SPA framework churn** (no Next.js / full React SPA bloat), while still allowing interactive experiments and rich Markdown + LaTeX writeups.
- **Stack:** **Astro** (static output mode)
  - Ships zero JS by default (fast, lean static HTML/CSS).
  - First-class **Markdown / MDX + LaTeX** (`remark-math` + `rehype-katex`) for physics writeups and derivations.
  - Normal HTML/CSS authoring in `.astro` components, with easy opt-in interactivity (`<script>` / Canvas / isolated islands) when needed.
- **Dev environment:** Managed via local `flake.nix` + `.envrc` (`use flake`) with `direnv` + `nix-direnv` (`nodejs_22`, `pnpm`).

## Hosting & Domain
- **Hosting:** **GitHub Pages** (free static hosting), auto-deployed on every push to `main` via `.github/workflows/deploy.yml` (`withastro/action@v3` + `actions/deploy-pages@v4`).
- **Repository:** Recommend naming the GitHub repo `<username>.github.io` so the site is served at the root URL (`https://<username>.github.io`) without needing a subpath base.
- **Domain:** None yet (can attach a custom domain to GitHub Pages later for free).

## Sections
- **Header / Hero:** `Vortex`, short matter-of-fact bio, primary blocky CTA buttons (`Projects`, `Writeups`, `CV`, `Email`).
- **Projects:** Compact cards in `src/data/projects.ts` with brief problem/tech summary, tags, and links (code/demo/writeup).
- **Writeups:** Markdown/MDX + LaTeX (KaTeX) articles in `src/content/writeups/`.
- **CV:** Dedicated `/cv` page with education, research/experience, technical skills, and print/PDF support (no Academic Snapshot block on the homepage).
- **Contact / Links:** `jazibimran11@gmail.com` + GitHub / relevant profiles (no "Services / Available for work" section).

## Decisions
- [x] Theme & identity: Solid dark mode + cobalt blue accent; `IBM Plex Sans` + `JetBrains Mono`; placeholder name `Vortex`; email `jazibimran11@gmail.com`.
- [x] Stack: Astro (static + KaTeX + MDX) via `flake.nix` (`nodejs_22`, `pnpm`).
- [x] Sections: Hero + Projects + Writeups on home, plus dedicated `/cv` page (no Academic Snapshot or numbered headings).
- [x] Hosting: GitHub Pages with GitHub Actions auto-deploy on push to `main`.
