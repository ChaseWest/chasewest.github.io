import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'playground'>;

const showAll = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/** Playground projects on the site: not drafts (drafts show in dev and build:drafts). */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('playground', ({ data }) => showAll || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export const statusLabel: Record<Project['data']['status'], string> = {
  idea: 'Idea',
  building: 'Building',
  live: 'Live',
  shelved: 'Shelved',
};

/** A project with an in-page demo is an .mdx entry (it imports its component). */
export const hasDemo = (p: Project) => p.filePath?.endsWith('.mdx') ?? false;
