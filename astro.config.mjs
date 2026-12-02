import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nestaihub.com',
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return (
          pathname !== '/404' &&
          !pathname.startsWith('/admin') &&
          !pathname.startsWith('/login') &&
          !pathname.startsWith('/private')
        );
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
