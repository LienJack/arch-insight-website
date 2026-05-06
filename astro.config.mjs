import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://arch-insight.lienjack.com',
  i18n: {
    locales: ['zh', 'en', 'ja'],
    defaultLocale: 'zh',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false
    }
  }
});
