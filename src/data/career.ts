import { PRODUCTS } from '../consts';

/** Career, newest first. `notes` is trusted HTML (links only). */
const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

export interface CareerRow {
  seasons: string;
  team: string;
  teamHref?: string;
  pos: string;
  notes: string;
  /** Exact start and end for the timeline, in decimal years, where whole years would leave a gap or overlap. */
  at?: [number, number];
}

export const career: CareerRow[] = [
  {
    seasons: '2026–',
    team: 'Better Collective',
    teamHref: PRODUCTS.betterCollective,
    pos: 'Director of Engineering, Betting Services',
    notes: `Rebuilt ${a(PRODUCTS.actionNetworkIos, 'Action Network')} on Expo, launched ${a(PRODUCTS.playbookIos, 'Playbook')}, shipped Prediction Pro in four weeks`,
  },
  {
    seasons: '2024–26',
    team: 'Better Collective',
    teamHref: PRODUCTS.betterCollective,
    pos: 'Director of Engineering',
    notes: 'One React Native stack across brands, iOS Live Activities, over-the-air updates',
  },
  {
    seasons: '2021–24',
    team: 'Action Network',
    teamHref: PRODUCTS.actionNetwork,
    pos: 'Senior Engineering Manager',
    notes: 'Acquired by Better Collective in 2021. Rebuilt QA, CI/CD and release workflows; mentored engineers into senior roles',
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
    notes: `The ${a(PRODUCTS.yahooFantasy, 'Yahoo Fantasy')} website, React Native in the apps for Survival and Pick’em, co-authored ${a(PRODUCTS.gifshot, 'GifShot')}`,
  },
  {
    seasons: '2011–14',
    at: [2011.83, 2014],
    team: 'The Jockey Club',
    teamHref: PRODUCTS.jockeyClub,
    pos: 'Software Engineer',
    notes: 'Racing data systems for results, entries and wagering',
  },
  {
    seasons: '2011',
    at: [2011, 2011.83],
    team: 'IntelliSurvey',
    teamHref: PRODUCTS.intellisurvey,
    pos: 'Project Manager',
    notes: 'Custom surveys for market research clients, including a car heatmap for J.D. Power',
  },
  {
    seasons: '2008–10',
    at: [2008.5, 2011],
    team: 'University IT',
    pos: 'IT and Development',
    notes: 'IT for a university department, and Palm PDA software for research in South Africa',
  },
];

/** First job in tech: IT and development for a university department. */
export const firstYear = 2008;
export const currentSeason = new Date().getFullYear() - firstYear + 1;
/** Full years in consumer tech, counted from The Jockey Club in November 2011. */
export const consumerYears = Math.floor((Date.now() - Date.UTC(2011, 10, 1)) / (365.25 * 86_400_000));
/** Action Network became part of Better Collective in 2021: one team, not two. */
const sameTeam: Record<string, string> = { 'Action Network': 'Better Collective' };
export const teams = new Set(career.map((c) => sameTeam[c.team] ?? c.team)).size;

/** Headline stat line, scoreboard style. `href` links the number to its public source. */
export const statLine: { abbr: string; value: string; label: string; href?: string }[] = [
  { abbr: 'AI%', value: '55%', label: 'Merged pull requests that were AI co-authored, Action Network app, October to December 2026' },
  { abbr: 'PRD', value: '30+', label: 'Consumer products across platforms' },
  // Value and link are filled from the App Store at build time (Scorebug.astro).
  { abbr: 'RTG', value: '4.8', label: 'Action Network on the App Store' },
  { abbr: 'CF%', value: '99.9+', label: 'Crash-free sessions, Action Network' },
];
