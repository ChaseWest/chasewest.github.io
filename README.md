# chasewest.github.io

Personal site and blog for Chase West, built with [Astro](https://astro.build), MDX, and Tailwind, and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321 (drafts and future-dated posts show here)
npm run check    # astro check
npm run build    # static output in dist/
```

## Content

- Posts: `src/content/posts/*.mdx`. Frontmatter: `title`, `description`, `date` (the publish date), optional `tags`, `updated`, `draft`, `pinned` (listed first on the home page, lowest number first).
- Playground: one file per project in `src/content/playground/`. Projects with a live demo are `.mdx` and import a component from `src/components/playground/`.
- About: `src/pages/about.mdx`. Resume: `src/pages/resume.astro`, which also prints as a two-page PDF.
- Career, apps and the home page's stats: `src/data/`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `master`, and again daily at 11:00 UTC so posts dated today go live without a push. Posts with `draft: true` or a future `date` are left out of the build.
