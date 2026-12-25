import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeArticle from './src/lib/rehype-article.mjs';

export default defineConfig({
  site: 'https://www.timmetz.nl',
  // Cloudflare Pages serves /page/ and redirects /page to it.
  trailingSlash: 'always',
  // The last two are separate pages in public/, which Astro doesn't know about.
  integrations: [sitemap({ customPages: ['https://www.timmetz.nl/realm-of-lewilyn/', 'https://www.timmetz.nl/koh-tan-eco-trail/'] })],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeArticle] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});
