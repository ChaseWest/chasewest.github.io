import { apps, type AppEntry } from '../data/apps';

export interface ResolvedApp extends AppEntry {
  iosUrl: string;
  androidUrl?: string;
  /** Display rating, e.g. "4.8". */
  stars: string;
  /** Display count, e.g. "40K+". */
  ratings: string;
  /** The raw average rating, for charts. */
  rating: number;
  /** The raw review count, for sorting only; never shown exactly. */
  count: number;
  icon?: string;
  /** True when the rating came from the App Store at build time. */
  live: boolean;
}

interface LookupResult {
  trackId: number;
  averageUserRating?: number;
  userRatingCount?: number;
  artworkUrl512?: string;
  artworkUrl100?: string;
}

/** "1M+", "40K+", "800+", "12". */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${Math.floor(n / 1_000_000)}M+`;
  if (n >= 1000) return `${Math.floor(n / 1000)}K+`;
  if (n >= 100) return `${Math.floor(n / 100) * 100}+`;
  return String(n);
}

async function lookup(ids: number[]): Promise<Map<number, LookupResult>> {
  const url = `https://itunes.apple.com/lookup?country=us&id=${ids.join(',')}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { results: LookupResult[] };
    return new Map(data.results.map((r) => [r.trackId, r]));
  } catch (err) {
    console.warn(`[appstore] lookup failed, using fallback ratings: ${err}`);
    return new Map();
  }
}

let cached: Promise<ResolvedApp[]> | undefined;

/** Every app with its current App Store rating and icon. One request per build. */
export function getApps(): Promise<ResolvedApp[]> {
  cached ??= lookup(apps.map((a) => a.ios)).then((found) =>
    apps.map((app) => {
      const hit = found.get(app.ios);
      const live = hit?.averageUserRating != null && hit.userRatingCount != null;
      const rating = live ? hit!.averageUserRating! : app.fallback.rating;
      const count = live ? hit!.userRatingCount! : app.fallback.count;
      return {
        ...app,
        iosUrl: `https://apps.apple.com/us/app/id${app.ios}`,
        androidUrl: app.android && `https://play.google.com/store/apps/details?id=${app.android}`,
        stars: rating.toFixed(1),
        ratings: formatCount(count),
        rating,
        count,
        icon: hit?.artworkUrl512 ?? hit?.artworkUrl100,
        live,
      };
    }),
  );
  return cached;
}
