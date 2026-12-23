import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://superdent.example',
  // Sanity images are downloaded and optimized at build (see src/components/SanityImage.astro)
  image: { domains: ['cdn.sanity.io'] },
  vite: {
    plugins: [tailwindcss()],
  },
});
