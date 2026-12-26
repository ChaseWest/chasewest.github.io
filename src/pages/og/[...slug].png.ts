import type { APIRoute } from 'astro';
import { SITE } from '../../consts';
import { getPublishedPosts } from '../../lib/posts';
import { getProjects } from '../../lib/playground';
import { renderOgImage, type OgCard } from '../../lib/og';

/**
 * Social cards, one per page: /og/index.png, /og/now.png, /og/writing/<post>.png.
 * BaseHead points og:image at the card matching the current path.
 */
export async function getStaticPaths() {
  const pages: { slug: string; card: OgCard }[] = [
    { slug: 'index', card: { title: SITE.title, eyebrow: 'Engineering leader', description: SITE.description } },
    { slug: 'writing', card: { title: 'Writing', eyebrow: SITE.title, description: 'Posts about leading engineering teams, shipping consumer products and using AI across the whole development cycle.' } },
    { slug: 'now', card: { title: 'Now', eyebrow: SITE.title, description: "What I'm working on outside of meetings, and what's on my mind this month." } },
    { slug: 'uses', card: { title: 'Uses', eyebrow: SITE.title, description: 'The software my teams and I use to build, ship and measure our apps.' } },
    { slug: 'playground', card: { title: 'Playground', eyebrow: SITE.title, description: 'Things I build to play around and learn. Some ship, some stay experiments.' } },
    { slug: 'about', card: { title: 'About', eyebrow: SITE.title, description: 'How I ended up in sports, how I lead, and what I do outside work.' } },
    { slug: 'resume', card: { title: 'Resume', eyebrow: SITE.title, description: 'Engineering leadership across the full development lifecycle in sports betting, fantasy and media.' } },
  ];
  const posts = (await getPublishedPosts()).map((post) => ({
    slug: `writing/${post.id}`,
    card: { title: post.data.title, eyebrow: 'Writing', description: post.data.description },
  }));
  const projects = (await getProjects()).map((p) => ({
    slug: `playground/${p.id}`,
    card: { title: p.data.title, eyebrow: 'Playground', description: p.data.description },
  }));
  return [...pages, ...posts, ...projects].map(({ slug, card }) => ({ params: { slug }, props: card }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as OgCard);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
