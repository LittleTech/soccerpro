/**
 * Google AdSense configuration modeled on SofaScore's safe, non-intrusive placements:
 * - Publisher ID (ca-pub-5951118447964815) is loaded globally in index.html
 * - public/ads.txt authorizes Google AdSense at the root domain (/ads.txt)
 * - Responsive Display Ad unit (4588796789) is active across all safe placements;
 *   you can swap individual adSlotId values anytime for per-placement reporting.
 */
export const ADSENSE_CLIENT_ID = 'ca-pub-5951118447964815';
export const DEFAULT_DISPLAY_SLOT_ID = '4588796789';

export const AD_CONFIG = {
  enabled: true,
  previewPlaceholders: import.meta.env.DEV,
} as const;

export interface AdSlotConfig {
  id: string;
  adSlotId: string;
  desktopSize: string;
  mobileSize: string;
}

export const AD_SLOTS: Record<
  | 'homeDashboardTop'
  | 'homeInFeed'
  | 'homeSidebarMrec'
  | 'matchesInFeed'
  | 'matchDetailBottom'
  | 'standingsSidebarMrec'
  | 'newsInFeed',
  AdSlotConfig
> = {
  homeDashboardTop: {
    id: 'soccerpro-home-top-leaderboard',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '728×90 / 970×90',
    mobileSize: '320×100',
  },
  homeInFeed: {
    id: 'soccerpro-home-infeed',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '728×90',
    mobileSize: '320×100',
  },
  homeSidebarMrec: {
    id: 'soccerpro-home-sidebar-mrec',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '300×250',
    mobileSize: '300×250',
  },
  matchesInFeed: {
    id: 'soccerpro-matches-infeed',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '728×90',
    mobileSize: '320×100',
  },
  matchDetailBottom: {
    id: 'soccerpro-match-detail-banner',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '728×90',
    mobileSize: '320×100',
  },
  standingsSidebarMrec: {
    id: 'soccerpro-standings-sidebar-mrec',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '300×250',
    mobileSize: '300×250',
  },
  newsInFeed: {
    id: 'soccerpro-news-infeed',
    adSlotId: DEFAULT_DISPLAY_SLOT_ID,
    desktopSize: '728×90',
    mobileSize: '320×100',
  },
};
