// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://apparent-accretion.lsvishaal7-cloudflare.workers.dev',

  vite: {
    plugins: [tailwindcss()]
  },

  image: {
    domains: ['images.unsplash.com']
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-heading'
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-body'
    }
  ],

  integrations: [sitemap()]
});