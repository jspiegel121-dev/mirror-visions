// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Pages the deploy workflow sets SITE_URL and BASE_PATH
// (e.g. https://<user>.github.io and /mirror-visions).
// Locally, and once the site moves to its own domain, the defaults apply.
export default defineConfig({
  site: process.env.SITE_URL || 'https://mirrorvisions.com',
  base: process.env.BASE_PATH || '/',
});
