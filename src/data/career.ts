import { PRODUCTS, RATINGS } from '../consts';

/**
 * Career, newest first. Every number anywhere on the site must be public or a
 * "Use" row in the vault's resume/metrics note. `notes` is trusted HTML (links only).
 */
const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

export const career = [
  {
    seasons: '2026–',
    team: 'Better Collective',
    teamHref: PRODUCTS.betterCollective,
    pos: 'Director, Betting Services',
    notes: `Rebuilt ${a(PRODUCTS.actionNetworkIos, 'Action Network')} on Expo, launched ${a(PRODUCTS.playbookIos, 'Playbook')}, shipped Prediction Pro in four weeks`,
  },
  {
    seasons: '2024–26',
    team: 'Better Collective',
    teamHref: PRODUCTS.betterCollective,
    pos: 'Director of Engineering',
    notes: 'iOS Live Activities, over-the-air releases, one store account per platform',
  },
  {
    seasons: '2021–24',
    team: 'Action Network',
    teamHref: PRODUCTS.actionNetwork,
    pos: 'Senior Engineering Manager',
    notes: 'Rebuilt QA, CI/CD and release workflows; mentored engineers into senior roles',
  },
  {
    seasons: '2018–21',
    team: 'Action Network',
    teamHref: PRODUCTS.actionNetwork,
    pos: 'Senior Software Engineer',
    notes: 'Moved the iOS app from native to React Native',
  },
  {
    seasons: '2014–18',
    team: 'Yahoo',
    teamHref: PRODUCTS.yahooFantasy,
    pos: 'Software Engineer',
    notes: `${a(PRODUCTS.yahooFantasy, 'Yahoo Fantasy Sports')}, early React Native apps, co-authored ${a(PRODUCTS.gifshot, 'GifShot')}`,
  },
] as const;

const firstYear = 2014;
export const currentSeason = new Date().getFullYear() - firstYear + 1;
export const teams = new Set(career.map((c) => c.team)).size;

/** Headline stat line, scoreboard style. `href` links the number to its public source. */
export const statLine: { abbr: string; value: string; label: string; href?: string }[] = [
  { abbr: 'YRS', value: '15+', label: 'Years in consumer tech' },
  { abbr: 'APPS', value: '30+', label: 'Consumer apps across our brands' },
  {
    abbr: 'RTG',
    value: RATINGS.actionNetworkIos.stars,
    label: `Action Network on the App Store, ${RATINGS.actionNetworkIos.count} ratings`,
    href: RATINGS.actionNetworkIos.href,
  },
  { abbr: 'CF%', value: '99.9+', label: 'Crash-free sessions, Action Network' },
];
