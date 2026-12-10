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

- Posts: `src/content/posts/*.mdx`. Frontmatter: `title`, `description`, `date` (the publish date), optional `tags`, `updated`, `draft`.
- Pages: `src/pages/now.mdx`, `uses.mdx`, `about.mdx`. The Now page's frontmatter also feeds the Now card on the home page.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `master`, and again daily at 11:00 UTC so posts dated today go live without a push. Posts with `draft: true` or a future `date` are left out of the build.
