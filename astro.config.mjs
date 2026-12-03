// @ts-check
import { defineConfig } from 'astro/config';

// Published as a GitHub Pages *project* site:
//   https://ducanhnguyen05.github.io/duc-anh-portfolio/
// Override with ASTRO_SITE / ASTRO_BASE env vars if the hosting location changes
// (for example ASTRO_BASE=/ for a ducanhnguyen05.github.io account repository).
const site = process.env.ASTRO_SITE || 'https://ducanhnguyen05.github.io';
const base = process.env.ASTRO_BASE || '/duc-anh-portfolio';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
});
