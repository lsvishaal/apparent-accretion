// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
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
  ]
});