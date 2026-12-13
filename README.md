# Vortex — Personal Website

Retro-modern dark + cobalt blue personal CV, technical projects showcase, and LaTeX physics writeups built with **Astro** (static output + MDX + KaTeX).

## Local Development

```bash
cd ~/projects/personal-site
direnv allow   # or: nix develop
pnpm dev       # starts local dev server at http://localhost:4321
```

## Build

```bash
pnpm build     # outputs static site to dist/
pnpm preview   # preview the production build locally
```

## Editing Content

- **Projects:** `src/data/projects.ts`
- **Physics Writeups (Markdown/MDX + LaTeX):** `src/content/writeups/*.mdx`
- **CV:** `src/pages/cv.astro`
- **Theme / Design System:** `src/styles/global.css`
