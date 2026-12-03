# Duc Anh Nguyen — AI/ML & Software Engineering Portfolio

Static technical portfolio built with **Astro**, **TypeScript**, and **plain CSS**, designed for fast static delivery on GitHub Pages with zero client-side framework overhead.

## Quick Start

```bash
npm install
npm run dev       # Start local dev server at http://localhost:4321/duc-anh-portfolio/
npm run check     # Run Astro + TypeScript diagnostics
npm run build     # Build static production output into dist/
npm run preview   # Preview the built dist/ folder locally
```

The production build writes static HTML, CSS, SVG diagrams, and self-hosted font assets to the **`dist/`** directory.

---

## Project Structure & Key Files for Edits

The repository is organized so future manual or agent edits stay predictable and isolated:

- **`src/data/profile.ts`** — Name, role (`Data Engineering student at SAMK`), two-line hero positioning, GitHub (`ducanhnguyen05`) and LinkedIn (`ducanh05-nguyen`) links, experience, education, project-mapped skills, and public CV configuration.
- **`src/content/projects/*.md`** — Individual project case studies managed as a typed Astro Content Collection (validated by `src/content.config.ts`). Each `.md` file generates a shareable static page at `/projects/<filename-without-extension>/`.
- **`src/styles/global.css`** — All visual tokens (`--color-bg`, `--color-surface`, `--color-text`, `--color-text-secondary`, `--color-accent`), self-hosted `@fontsource` font imports (`Instrument Sans`, `Inter`, `IBM Plex Mono`), layout rules, focus states, and `@media (prefers-reduced-motion: reduce)` handling.
- **`src/components/Diagram*.astro`** — Original, accessible inline SVG system diagrams.
- **`src/utils/paths.ts`** — Base-path helper (`withBase`) ensuring internal links and assets work under both `/` (account site) and `/<repo-name>/` (project site), plus build-time verification for the optional public CV file.

---

## How to Add or Edit a Project

1. Create a new Markdown file in `src/content/projects/`, for example `src/content/projects/my-new-project.md`. Its URL will automatically become `/projects/my-new-project/`.
2. Include the frontmatter defined in `src/content.config.ts`:

```markdown
---
order: 6
featured: false
category: selected # 'selected' (main grid) or 'additional' (compact row)
title: "Project Title"
shortTitle: "Short Title"
seoDescription: "One-sentence meta description for search and link previews."
context: "Course / Organization / Competition"
timeline: "Spring 2026" # Optional — omit if unconfirmed
collaboration: "Individual project" # Or "Team project"
outcomeHighlight: "Key verified outcome or metric"
summary: "Two-sentence summary shown on the home page and case-study header."
stack:
  - "Python"
  - "Docker"
evidenceLinks:
  - label: "GitHub Repository — Project Service"
    url: "https://github.com/ducanhnguyen05/example-repo"
    verified: true
---

## Problem
...

## My Contribution
...

## System & Technical Approach
...

## What Was Demonstrated & Measured
...
```

3. **Evidence links:** Links inside `evidenceLinks` render **only** when a valid URL is provided and `verified` is `true` (default). Leave `evidenceLinks: []` until public repositories, demos, or documentation links are ready to share.
4. **Example XRF spectrum (Geant4 project):** Once you have a shareable spectrum image, place it in `public/images/xrf-spectrum.png` and add `spectrumAsset` to `src/content/projects/geant4-xrf-simulation.md`:

```yaml
spectrumAsset:
  src: "/images/xrf-spectrum.png"
  alt: "Simulated Geant4 XRF photon count spectrum across energy channels"
  caption: "Example simulated XRF spectrum generated with Geant4 and C++."
```

---

## How to Add or Replace the Public CV

For privacy, **do not commit your raw CV containing your phone number or private address**. `.gitignore` blocks `Duc_Anh_Nguyen*.pdf` in the repository root as an extra safeguard.

When you have a redacted, public-ready PDF:

1. Place the approved PDF at **`public/cv/duc-anh-nguyen-cv.pdf`** (or choose another filename inside `public/cv/`).
2. Confirm `cv` in `src/data/profile.ts`:
   ```ts
   cv: {
     enabled: true,
     publicFile: 'cv/duc-anh-nguyen-cv.pdf',
     downloadLabel: 'Download CV',
   }
   ```
3. Run `npm run build`. The build checks whether `public/cv/duc-anh-nguyen-cv.pdf` exists on disk:
   - **File absent or `enabled: false`:** No "Download CV" link is rendered anywhere on the site.
   - **File present and `enabled: true`:** The "Download CV" action automatically appears in the hero, contact panel, and footer.
4. To replace the CV later, overwrite `public/cv/duc-anh-nguyen-cv.pdf` and push to `main` (or rebuild). To hide it again, delete the PDF from `public/cv/` or set `enabled: false`.

---

## Deploying to GitHub Pages

This project includes `.github/workflows/deploy.yml` following the official Astro GitHub Pages deployment workflow (`withastro/action@v6` + `actions/deploy-pages@v5`). Astro builds static files into **`dist/`**, which the workflow uploads and deploys automatically on pushes to `main`.

### Step 1: Base Path (Project Site vs. Account Site)

#### Current setup — Project Repository (`https://ducanhnguyen05.github.io/duc-anh-portfolio/`) *(Default)*
This repository (`ducanhnguyen05/duc-anh-portfolio`) is configured as a GitHub Pages **project site**:
- `astro.config.mjs` defaults `site` to `'https://ducanhnguyen05.github.io'` and `base` to `'/duc-anh-portfolio'`.
- `.github/workflows/deploy.yml` also passes the same values explicitly to the build:
  ```yaml
  env:
    ASTRO_SITE: 'https://ducanhnguyen05.github.io'
    ASTRO_BASE: '/duc-anh-portfolio'
  ```
- Local `npm run build` / `npm run preview` therefore serve the site under `/duc-anh-portfolio/`.

#### Alternative — Account Site (`https://ducanhnguyen05.github.io`)
If you later move the site to a repository named **`ducanhnguyen05.github.io`**, serve it from the root by setting `ASTRO_BASE: '/'` in `.github/workflows/deploy.yml` (and changing the `base` default in `astro.config.mjs` to `'/'` for local builds).

All internal navigation links, case-study URLs, favicons, and bundled font/CSS assets automatically route through the configured `base`.

### Step 2: Enable GitHub Actions in Repository Settings

1. Push this folder to your GitHub repository's `main` branch (including `package.json`, `package-lock.json`, and `.github/workflows/deploy.yml`).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (do *not* select "Deploy from a branch"; the workflow builds the **`dist/`** folder automatically and publishes it as a Pages artifact).
4. Open the **Actions** tab to watch **Deploy to GitHub Pages** complete, or trigger it manually via **Run workflow**.
