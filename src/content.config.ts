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
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
