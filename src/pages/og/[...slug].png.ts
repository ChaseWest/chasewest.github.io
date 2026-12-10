import type { APIRoute } from 'astro';
import { SITE } from '../../consts';
import { getPublishedPosts } from '../../lib/posts';
import { renderOgImage, type OgCard } from '../../lib/og';

/**
 * Social cards, one per page: /og/index.png, /og/now.png, /og/writing/<post>.png.
 * BaseHead points og:image at the card matching the current path.
 */
export async function getStaticPaths() {
  const pages: { slug: string; card: OgCard }[] = [
    { slug: 'index', card: { title: SITE.title, eyebrow: 'Engineering leader', description: SITE.description } },
    { slug: 'writing', card: { title: 'Writing', eyebrow: SITE.title, description: 'Posts about leading mobile and web teams, React Native and Expo, and using AI on a real engineering team.' } },
    { slug: 'now', card: { title: 'Now', eyebrow: SITE.title, description: "What I'm working on outside of meetings, and what's on my mind this month." } },
    { slug: 'uses', card: { title: 'Uses', eyebrow: SITE.title, description: 'The hardware and software I use day to day.' } },
    { slug: 'about', card: { title: 'About', eyebrow: SITE.title, description: 'Director of Betting Services at Better Collective. 15+ years in consumer tech, most of it in sports.' } },
  ];
  const posts = (await getPublishedPosts()).map((post) => ({
    slug: `writing/${post.id}`,
    card: { title: post.data.title, eyebrow: 'Writing', description: post.data.description },
  }));
  return [...pages, ...posts].map(({ slug, card }) => ({ params: { slug }, props: card }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as OgCard);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
