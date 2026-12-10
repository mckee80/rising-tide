// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://risingtidetimberframes.com',
  output: 'static',
  compressHTML: true,
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/photo-review') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
