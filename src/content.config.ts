import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts. Drafts live in the Obsidian vault until approved; a post is
 * copied here only with `status: approved`. `date` is the publish date: the
 * daily scheduled build publishes a post once its date has arrived.
 *
 * `month` (YYYY-MM) marks a post written later about that month's work. Such
 * posts show the month instead of a day (see `postLabel` in lib/posts.ts);
 * set `date` to the first of that month so they sort in place.
 */
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    month: z
      .string()
      .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'month must be YYYY-MM')
      .optional(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Posts that tell one story across several, listed together at the end of each. Names in lib/posts.ts. */
    series: z.enum(['platform']).optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Playground: things Chase builds for fun or to learn. One file per project in
 * src/content/playground/. Plain notes are .md; a project with a live demo is
 * .mdx and imports an Astro component from src/components/playground/ (see
 * the draft odds-converter.mdx for the pattern; MDX can't hold an inline
 * <script> with braces). Drafts show only in dev and
 * `npm run build:drafts`, the same as posts.
 */
const playground = defineCollection({
  loader: glob({ base: './src/content/playground', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['idea', 'building', 'live', 'shelved']),
    /** When it started, YYYY-MM. Leave out if unsure. */
    started: z
      .string()
      .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'started must be YYYY-MM')
      .optional(),
    /** Where to try it, when it lives somewhere else (an app store, a repo). */
    link: z.object({ label: z.string(), href: z.url() }).optional(),
    /** Slug of a related post under /writing/. */
    post: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Sort order on the list page, lowest first; ties sort by title. */
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, playground };
