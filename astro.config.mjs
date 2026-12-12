// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const env = /** @type {any} */ (globalThis).process?.env ?? {};

export default defineConfig({
  site: env.ASTRO_SITE || undefined,
  base: env.ASTRO_BASE || '/',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
