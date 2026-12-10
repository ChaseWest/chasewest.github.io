export const SITE = {
  title: 'Chase West',
  description:
    'Chase West leads mobile and web engineering for sports betting and media brands at Better Collective.',
  author: 'Chase West',
  locale: 'en-US',
};

export const LINKS = {
  github: 'https://github.com/ChaseWest',
  linkedin: 'https://www.linkedin.com/in/westchase/',
  // TODO: add a public resume PDF at public/resume.pdf and set this to '/resume.pdf'.
  resume: null as string | null,
};

/** Product and project links. All checked 2026-12-10. */
export const PRODUCTS = {
  betterCollective: 'https://bettercollective.com',
  actionNetwork: 'https://www.actionnetwork.com',
  actionNetworkIos: 'https://apps.apple.com/us/app/action-network-sports-betting/id1083677479',
  actionNetworkAndroid: 'https://play.google.com/store/apps/details?id=com.sportsaction.action',
  playbookIos: 'https://apps.apple.com/us/app/playbook-sports-betting/id6800790450',
  playbookAndroid: 'https://play.google.com/store/apps/details?id=com.bc.playbook',
  rotoGrinders: 'https://rotogrinders.com',
  fantasyLabs: 'https://www.fantasylabs.com',
  vegasInsider: 'https://www.vegasinsider.com',
  scoresAndOdds: 'https://www.scoresandodds.com',
  yahooFantasy: 'https://football.fantasysports.yahoo.com',
  jockeyClub: 'https://www.jockeyclub.com',
  gifshot: 'https://www.npmjs.com/package/gifshot',
  cronshot: 'https://github.com/YahooArchive/cronshot',
};

/** Public store ratings, as shown on the App Store on 2026-12-10. */
export const RATINGS = {
  actionNetworkIos: { stars: '4.8', count: '40K+', href: PRODUCTS.actionNetworkIos },
  playbookIos: { stars: '4.9', count: '800+', href: PRODUCTS.playbookIos },
};

export const NAV = [
  { href: '/writing/', label: 'Writing' },
  { href: '/now/', label: 'Now' },
  { href: '/uses/', label: 'Uses' },
  { href: '/about/', label: 'About' },
];
