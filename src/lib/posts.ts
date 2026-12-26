import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/**
 * Posts visible on the site: not drafts, and dated today or earlier.
 * Drafts and future-dated posts also show in `astro dev`, and in a build run
 * with SHOW_DRAFTS=1 (`npm run build:drafts`), so they can be previewed locally.
 * Never set SHOW_DRAFTS in the deploy workflow.
 */
const showAll = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getPublishedPosts(): Promise<Post[]> {
  const now = Date.now();
  const posts = await getCollection(
    'posts',
    ({ data }) => showAll || (!data.draft && data.date.valueOf() <= now),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * How a post's date reads on the site. A post with `month` was written later
 * about that month, so it shows only the month and year.
 */
export function postLabel(post: Post): { date: Date; precision: 'day' | 'month' } {
  const { month, date } = post.data;
  return month ? { date: new Date(`${month}-01T00:00:00Z`), precision: 'month' } : { date, precision: 'day' };
}

export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getTags(posts: Post[]): { tag: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, slug: slugifyTag(tag), count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Series a post can belong to (`series:` in its frontmatter). */
export const SERIES: Record<NonNullable<Post['data']['series']>, { title: string; blurb: string }> = {
  platform: {
    title: 'One mobile platform',
    blurb: 'Moving our brands onto one React Native architecture, from the first small app to the payoff.',
  },
};
