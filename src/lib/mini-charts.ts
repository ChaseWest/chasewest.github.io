/**
 * Small server-rendered SVG charts, shared by the resume box score and posts.
 * Every value is a "Use" row in the vault's career/resume/metrics note, and only
 * in the form cleared there: ratings, percentages and multiples, never counts.
 *   Google Play rating: 2.96 (Jan 2026), 2.93 (Jun 2026), 4.66 (Dec 27); the new app shipped Aug 31.
 *   BetSync links per month vs the May-Aug average: Sep ~39x, Oct ~23x, Nov ~17x, Dec ~14x on pace.
 *   AI co-authored share of merged PRs: Aug 29%, Oct-Dec 55%.
 * One series per chart, so no legends: the title names it. "Before" bars are gray.
 *
 * Text is set in viewBox units, so `W` should be close to the width the chart
 * renders at: about 240 in the resume's row of three, about 600 in a post.
 */
export interface Dims {
  W: number;
  H: number;
}

const P = { l: 36, r: 10, t: 18, b: 24 };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function frame({ W, H }: Dims) {
  return { iw: W - P.l - P.r, ih: H - P.t - P.b };
}

function grid(d: Dims, ticks: number[], y: (v: number) => number, fmt: (v: number) => string) {
  return ticks
    .map(
      (t) =>
        `<line x1="${P.l}" x2="${d.W - P.r}" y1="${y(t)}" y2="${y(t)}" stroke="var(--border)"/>` +
        `<text x="${P.l - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${fmt(t)}</text>`,
    )
    .join('');
}

interface BarSpec {
  cats: string[];
  vals: number[];
  max: number;
  ticks: number[];
  fmt: (v: number) => string;
  labels: number[];
  off?: number[];
  tips: string[];
  ref?: { v: number; label: string };
}

function bars(d: Dims, s: BarSpec): string {
  const { iw, ih } = frame(d);
  const y = (v: number) => P.t + ih - (v / s.max) * ih;
  const step = iw / s.cats.length;
  const bw = Math.min(step - 2, 46);
  let out = grid(d, s.ticks, y, s.fmt);
  s.vals.forEach((v, i) => {
    const x = P.l + i * step + (step - bw) / 2;
    const top = y(v);
    const h = P.t + ih - top;
    const r = Math.min(4, h / 2, bw / 2);
    const fill = s.off?.includes(i) ? 'var(--bar-off)' : 'var(--bar-on)';
    out += `<path d="M${x},${P.t + ih} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${P.t + ih} Z" fill="${fill}"/>`;
    if (s.labels.includes(i)) out += `<text x="${x + bw / 2}" y="${top - 5}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--fg)">${s.fmt(v)}</text>`;
    out += `<text x="${x + bw / 2}" y="${d.H - 7}" text-anchor="middle" font-size="11" fill="var(--muted)">${s.cats[i]}</text>`;
    out += `<rect x="${P.l + i * step}" y="${P.t}" width="${step}" height="${ih}" fill="transparent" data-tip="${esc(s.tips[i])}"/>`;
  });
  if (s.ref) {
    const ry = y(s.ref.v);
    out += `<line x1="${P.l}" x2="${d.W - P.r}" y1="${ry}" y2="${ry}" stroke="var(--fg)" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>`;
    out += `<text x="${P.l + 4}" y="${ry - 4}" text-anchor="start" font-size="10" fill="var(--muted)">${s.ref.label}</text>`;
  }
  out += `<line x1="${P.l}" x2="${d.W - P.r}" y1="${P.t + ih}" y2="${P.t + ih}" stroke="var(--muted)"/>`;
  return out;
}

function playRating(d: Dims): string {
  const { iw, ih } = frame(d);
  const pts = [
    { m: 1, v: 2.96, tip: 'January 2026: 3.0 on Google Play' },
    { m: 6, v: 2.93, tip: 'June 2026: 2.9 on Google Play' },
    { m: 12, v: 4.66, tip: 'December 2026: 4.7 on Google Play' },
  ];
  const x = (m: number) => P.l + 8 + ((m - 1) / 11) * (iw - 16);
  const y = (v: number) => P.t + ih - ((v - 1) / 4) * ih;
  let out = grid(d, [1, 3, 5], y, (v) => v.toFixed(1));
  const ship = x(9);
  out += `<line x1="${ship}" x2="${ship}" y1="${P.t}" y2="${P.t + ih}" stroke="var(--fg)" stroke-dasharray="3 3" opacity=".6"/>`;
  out += `<text x="${ship - 4}" y="${P.t + 10}" text-anchor="end" font-size="10" fill="var(--muted)">New app ships</text>`;
  out += `<polyline points="${pts.map((p) => `${x(p.m)},${y(p.v)}`).join(' ')}" fill="none" stroke="var(--bar-on)" stroke-width="2" stroke-linejoin="round"/>`;
  pts.forEach((p, i) => {
    out += `<circle cx="${x(p.m)}" cy="${y(p.v)}" r="4.5" fill="var(--bar-on)" stroke="var(--surface)" stroke-width="2"/>`;
    if (i > 0) out += `<text x="${x(p.m) + (i === 2 ? -6 : 0)}" y="${y(p.v) - 9}" text-anchor="${i === 2 ? 'end' : 'middle'}" font-size="11" font-weight="600" fill="var(--fg)">${p.v.toFixed(1)}</text>`;
    out += `<text x="${x(p.m)}" y="${d.H - 7}" text-anchor="middle" font-size="11" fill="var(--muted)">${['Jan', 'Jun', 'Dec'][i]}</text>`;
    out += `<circle cx="${x(p.m)}" cy="${y(p.v)}" r="14" fill="transparent" data-tip="${esc(p.tip)}"/>`;
  });
  return out;
}

export interface MiniChart {
  title: string;
  caption: string;
  svg: string;
  /** Screen-reader summary of the whole chart. */
  label: string;
  /** Table view: [measure, period, values]. */
  row: [string, string, string];
}

export type ChartName = 'play-rating' | 'sportsbook-links' | 'ai-share';

export function miniChart(name: ChartName, d: Dims): MiniChart {
  switch (name) {
    case 'play-rating':
      return {
        title: 'Google Play rating',
        caption: 'Action Network, before and after the rebuilt app shipped.',
        svg: playRating(d),
        label: 'Google Play rating: about 2.9 in the first half of 2026, 4.7 in December after the rebuilt app shipped.',
        row: ['Google Play rating', 'January / June / December 2026', '3.0 / 2.9 / 4.7'],
      };
    case 'sportsbook-links':
      return {
        title: 'Sportsbook links',
        caption: 'Links each month as a multiple of the May to August average. December is on pace.',
        svg: bars(d, {
          cats: ['Before', 'Sep', 'Oct', 'Nov', 'Dec'],
          vals: [1, 39, 23, 17, 14],
          max: 40,
          ticks: [0, 20, 40],
          fmt: (v) => `${v}x`,
          labels: [0, 1, 4],
          off: [0],
          ref: { v: 10, label: '10x' },
          tips: ['May to August average: the 1x baseline', 'September: about 39x', 'October: about 23x', 'November: about 17x', 'December, on pace: about 14x'],
        }),
        label: 'Sportsbook links per month after launch, as a multiple of the pre-launch average: about 39x in September, 23x in October, 17x in November and 14x in December.',
        row: ['Sportsbook links vs pre-launch', 'Sep / Oct / Nov / Dec (pace)', '39x / 23x / 17x / 14x'],
      };
    case 'ai-share':
      return {
        title: 'AI co-authored pull requests',
        caption: 'Share of merged pull requests. A minimum: only tagged work counts.',
        svg: bars(d, {
          cats: ['Aug', 'Oct–Dec'],
          vals: [29, 55],
          max: 100,
          ticks: [0, 50, 100],
          fmt: (v) => `${v}%`,
          labels: [0, 1],
          off: [0],
          tips: ['August: 29% of merged pull requests', 'October to December: 55% of merged pull requests'],
        }),
        label: 'AI co-authored share of merged pull requests: 29% in August, 55% from October to December.',
        row: ['AI co-authored merged PRs', 'August / October to December', '29% / 55%'],
      };
  }
}
