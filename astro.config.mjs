import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.mysleepergame.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
});
