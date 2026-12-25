// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/** @type {Record<string, string | undefined>} */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const site = env.SITE_URL || undefined;
const base = env.SITE_BASE || '/';

// PersonalWebsite — Astro 5 SSG + Tailwind CSS v4.
// Bilingual routing is implemented explicitly (EN at `/`, ZH mirror under `/zh/`)
// so that every route has a hand-written, independently typeset page tree.
export default defineConfig({
  ...(site ? { site } : {}),
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});
