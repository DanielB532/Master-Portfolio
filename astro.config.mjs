import { defineConfig } from 'astro/config';

// Update `site` once the custom domain is live (used for canonical URLs and social previews).
export default defineConfig({
  site: 'https://danielboadu.vercel.app',
  // Old case study, now a card in the AI tools section
  redirects: { '/work/html-email-fixes': '/#automations' },
});
