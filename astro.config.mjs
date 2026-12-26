// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://chasewest.github.io',

  // Keep Astro's and Vite's caches out of node_modules: Conductor's check
  // sandbox blocks writes there, so a cache in node_modules breaks `astro build`.
  cacheDir: './.cache/astro',

  integrations: [mdx(), sitemap()],

  // Now and Uses were folded into Playground and About on 2026-12-27.
  redirects: {
    '/now/': '/playground/',
    '/uses/': '/playground/this-site/',
    // Posts merged, moved or cut in the 2026-12-27 blog revisit.
    '/writing/scoping-playbook/': '/writing/playbook-in-three-months/',
    '/writing/starting-a-rebuild-with-claude-code/': '/writing/building-an-app-with-claude-code/',
    '/writing/three-months-of-ai-on-the-team/': '/writing/building-an-app-with-claude-code/',
    '/writing/one-codebase-many-newsrooms/': '/writing/glue-work/',
    '/writing/how-i-keep-learning/': '/about/',
    '/writing/watch-dogs/': '/about/',
    '/writing/our-family-calendar/': '/playground/squaddle/',
    '/writing/too-many-app-store-accounts/': '/writing/',
    '/writing/puzzles-and-debugging/': '/writing/a-sort-bug-on-two-javascript-engines/',
  },

  // App icons come from Apple's CDN at build time and are optimized into dist/.
  image: {
    remotePatterns: [{ protocol: 'https', hostname: '**.mzstatic.com' }],
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      weights: ['400'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      // Scoreboard numerals and broadcast-style labels.
      provider: fontProviders.fontsource(),
      name: 'Barlow Condensed',
      cssVariable: '--font-barlow-condensed',
      weights: ['500', '600', '700'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['400', '500'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
    },
  },

  vite: {
    cacheDir: './.cache/vite',
    plugins: [tailwindcss()],
  },
});
