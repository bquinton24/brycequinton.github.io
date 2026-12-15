// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site deployed to GitHub Pages at the custom domain in public/CNAME.
export default defineConfig({
  site: 'https://www.brycequinton.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: '_assets' },
  integrations: [sitemap()],
  image: {
    // Responsive images get srcset + sizes automatically.
    layout: 'constrained',
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
