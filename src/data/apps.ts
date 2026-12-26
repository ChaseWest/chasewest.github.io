/**
 * Apps across the brands I lead. Store links checked 2026-12-10.
 *
 * Ratings and icons come from Apple's public lookup API at build time (see
 * src/lib/appstore.ts), so the daily build keeps them current. The `fallback`
 * values are what the App Store showed on 2026-12-10 and are used only if that
 * request fails. Google Play has no public API, so Android ratings aren't shown.
 *
 * Sunsetting and unmaintained apps are left out on purpose.
 */
export type AppGroup = 'Betting' | 'Fantasy' | 'At Yahoo';

export interface AppEntry {
  name: string;
  group: AppGroup;
  blurb: string;
  /** App Store id. */
  ios: number;
  /** Google Play package name, when there's an Android app. */
  android?: string;
  site?: string;
  /** Id of a post about this app (its file name in src/content/posts); the card links to it. */
  post?: string;
  featured?: boolean;
  fallback: { rating: number; count: number };
}

export const apps: AppEntry[] = [
  {
    name: 'Action Network',
    group: 'Betting',
    blurb:
      'Odds, bet tracking, live scores and expert picks. We rebuilt it on Expo in 2026 and now ship a release every two weeks.',
    ios: 1083677479,
    android: 'com.sportsaction.action',
    site: 'https://www.actionnetwork.com',
    post: 'rebuilding-action-network-on-expo',
    featured: true,
    fallback: { rating: 4.76, count: 40645 },
  },
  {
    name: 'Playbook',
    group: 'Betting',
    blurb:
      'Follow betting creators, find daily profit boosts and build custom parlays. First commit to both app stores in about three months.',
    ios: 6800790450,
    android: 'com.bc.playbook',
    post: 'playbook-in-three-months',
    featured: true,
    fallback: { rating: 4.87, count: 829 },
  },
  {
    name: 'Scores and Odds',
    group: 'Betting',
    blurb: 'Opening lines, current odds and live scores, with odds comparison across sportsbooks.',
    ios: 430671164,
    android: 'com.scoresandodds.mobile',
    site: 'https://www.scoresandodds.com',
    fallback: { rating: 4.72, count: 19192 },
  },
  {
    name: 'VegasInsider',
    group: 'Betting',
    blurb: 'Current odds, live scores and betting analysis for new and experienced bettors.',
    ios: 1629510597,
    android: 'com.rotogrinders.vegasinsider',
    site: 'https://www.vegasinsider.com',
    fallback: { rating: 4.67, count: 2396 },
  },
  {
    name: 'ParlayIQ',
    group: 'Betting',
    blurb: 'Builds parlays from thousands of simulations on RotoGrinders and Scores and Odds projections.',
    ios: 6443610014,
    fallback: { rating: 4.69, count: 585 },
  },
  {
    name: 'PickLabs',
    group: 'Betting',
    blurb: 'Player prop picks from expert and model projections, sent straight to your sportsbook.',
    ios: 6756588908,
    android: 'com.rotogrinders.picklabs',
    fallback: { rating: 4.33, count: 12 },
  },
  {
    name: 'RotoGrinders',
    group: 'Fantasy',
    blurb: 'Daily fantasy lineup building, projections and research on your phone.',
    ios: 1023917238,
    android: 'com.rotogrinders.rg_lineups',
    site: 'https://rotogrinders.com',
    fallback: { rating: 4.75, count: 14995 },
  },
  {
    name: 'FantasyLabs',
    group: 'Fantasy',
    blurb: 'Rankings, projections and tools for best ball and season-long fantasy football.',
    ios: 6744127907,
    android: 'com.bc.fantasylabs',
    site: 'https://www.fantasylabs.com',
    fallback: { rating: 4.39, count: 89 },
  },
  {
    name: 'SimLabs',
    group: 'Fantasy',
    blurb: 'A DFS lineup optimizer that runs simulations to build and rank lineups.',
    ios: 6504044457,
    android: 'com.rg.simlabs',
    fallback: { rating: 4.72, count: 130 },
  },
  {
    name: 'LineupHQ for DraftKings',
    group: 'Fantasy',
    blurb: 'Build an optimal DraftKings lineup in seconds.',
    ios: 1146908987,
    fallback: { rating: 4.7, count: 3333 },
  },
  {
    name: 'LineupHQ for FanDuel',
    group: 'Fantasy',
    blurb: 'Build an optimal FanDuel lineup in seconds.',
    ios: 1132689942,
    fallback: { rating: 4.68, count: 2491 },
  },
  {
    name: 'Yahoo Fantasy',
    group: 'At Yahoo',
    blurb:
      'Fantasy football, basketball, baseball and hockey. I worked mostly on the website, and in early 2017 we brought React Native into this app for the Survival and Pick’em games, which had no native versions.',
    ios: 328415391,
    android: 'com.yahoo.mobile.client.android.fantasyfootball',
    site: 'https://sports.yahoo.com/fantasy/',
    fallback: { rating: 4.79, count: 1010666 },
  },
];

export const appGroups: AppGroup[] = ['Betting', 'Fantasy', 'At Yahoo'];
