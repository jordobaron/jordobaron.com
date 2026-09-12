// @ts-check
import { defineConfig } from 'astro/config';
import base from './astro.config.mjs';

// Local-only build of the component gallery (gallery/pages/index.astro).
// Run with `pnpm components`; output lands in .components/ and is never deployed.
export default defineConfig({
  ...base,
  srcDir: './gallery',
  outDir: './.components',
  server: { port: 4322 },
});
