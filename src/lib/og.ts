import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { SITE } from '../consts';

// Satori reads woff/ttf (not woff2), so the cards use the @fontsource files.
const fontFile = (pkg: string, file: string) =>
  readFile(resolve(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fonts ??= Promise.all([
    fontFile('inter', 'inter-latin-400-normal.woff'),
    fontFile('inter', 'inter-latin-600-normal.woff'),
    fontFile('instrument-serif', 'instrument-serif-latin-400-normal.woff'),
  ]).then(([inter, interBold, serif]) => [
    { name: 'Inter', data: inter, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: interBold, weight: 600 as const, style: 'normal' as const },
    { name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'normal' as const },
  ]);
  return fonts;
}

type Node = { type: string; props: Record<string, unknown> & { style?: Record<string, unknown> } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export interface OgCard {
  title: string;
  eyebrow?: string;
  description?: string;
}

/** Render a 1200x630 social card as PNG bytes. */
export async function renderOgImage({ title, eyebrow, description }: OgCard): Promise<Uint8Array> {
  const titleSize = title.length > 60 ? 76 : title.length > 32 ? 92 : 112;

  const tree = h(
    'div',
    {
      // Explicit size and border-box: with width 100% Satori adds the padding on top.
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      background: '#0c0d0f',
      color: '#ecebe8',
      fontFamily: 'Inter',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', gap: 20 }, [
        h(
          'div',
          {
            width: 56,
            height: 56,
            borderRadius: 56,
            background: '#ecebe8',
            color: '#0c0d0f',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Instrument Serif',
            fontSize: 26,
          },
          'CW',
        ),
        h(
          'div',
          { fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: '#6ea0ff', fontWeight: 600 },
          eyebrow ?? SITE.title,
        ),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
        h(
          'div',
          { fontFamily: 'Instrument Serif', fontSize: titleSize, lineHeight: 1.02, letterSpacing: -1.5 },
          title,
        ),
        description
          ? h('div', { fontSize: 30, lineHeight: 1.4, color: '#9a9892', maxWidth: 980 }, description)
          : h('div', {}, ''),
      ]),
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #26282d',
          paddingTop: 28,
          fontSize: 24,
          color: '#9a9892',
        },
        [h('div', {}, SITE.title), h('div', { color: '#ecebe8' }, 'chasewest.github.io')],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
