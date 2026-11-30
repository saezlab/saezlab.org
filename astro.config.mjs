// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  vite: {
      plugins: [tailwindcss()]
    },
   site: 'https://saezlab.org',
   base: '',
   // The software catalogue page was retired; the navigation links to GitHub instead.
   redirects: {
     '/software': 'https://github.com/saezlab',
   },
  integrations: [react(), mdx()]
});
