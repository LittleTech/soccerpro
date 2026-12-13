import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Flame, Newspaper, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEAGUES, LEAGUES_BY_ID, MATCHES, NEWS_ARTICLES } from '../data/footballData';
import { AD_SLOTS } from '../config/ads';
import { AdSlot } from '../components/AdSlot';
import { LeagueBadge } from '../components/icons/FootballCrests';
import { LiveBadge, MatchCard } from '../components/MatchCard';
import { NewsCard } from '../components/NewsCard';
import { PredictionTipsPanel } from '../components/PredictionTipsPanel';
import {
  WhatsAppCommunitySection,
  WhatsAppInlineBanner,
  WhatsAppSidebarCards,
} from '../components/WhatsAppBanners';
import { WhatsAppButton } from '../components/WhatsAppCTA';
import { LeagueId, Match, MatchStatus } from '../types/football';

type FilterTab = 'ALL' | MatchStatus;

export const HomePage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<FilterTab>('ALL');
  const [selectedLeague, setSelectedLeague] = useState<LeagueId | 'all'>('all');

  const topMatchesToday = useMemo(
    () => MATCHES.filter((m) => m.featured).slice(0, 3),
    [],
  );

  const filteredMatches = useMemo(() => {
    return MATCHES.filter((m) => {
      const statusOk = statusFilter === 'ALL' || m.status === statusFilter;
      const leagueOk = selectedLeague === 'all' || m.leagueId === selectedLeague;
      return statusOk && leagueOk;
    });
  }, [statusFilter, selectedLeague]);

  const groupedMatches = useMemo(() => {
    const map = new Map<LeagueId, Match[]>();
    for (const match of filteredMatches) {
      const list = map.get(match.leagueId) ?? [];
      list.push(match);
      map.set(match.leagueId, list);
    }
    return Array.from(map.entries()).map(([leagueId, matches]) => ({
      league: LEAGUES_BY_ID[leagueId],
      matches,
    }));
  }, [filteredMatches]);

  const upcomingMatches = useMemo(
    () => MATCHES.filter((m) => m.status === 'UPCOMING'),
    [],
  );

  const leadNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1, 4);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Eye-Catching Stadium Hero */}
      <section
        aria-label="SoccerPro Hero"
        className="relative w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#071836] border-b sm:border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.45)]"
      >
        <div className="relative min-h-[340px] sm:min-h-[385px] lg:min-h-[420px] flex items-end">
          <img
            src="/images/hero-stadium.jpg"
            alt="Football players under illuminated stadium night floodlights"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          {/* Rich directional broadcast scrim leaving players bright and crisp on desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061329] via-[#061329]/82 to-[#061329]/20 lg:bg-gradient-to-r lg:from-[#061329] lg:via-[#061329]/72 lg:to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_35%,rgba(8,123,255,0.22),transparent_52%)] pointer-events-none" />

          <div className="relative z-10 w-full px-4 pt-24 pb-3.5 sm:px-8 sm:pt-20 sm:pb-6 lg:px-11 lg:pt-24 lg:pb-7 lg:max-w-2xl">
            <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.06] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Live Football{' '}
              <span className="block text-[#FF9D00]">Like Never Before!</span>
            </h1>

            <p className="mt-2.5 max-w-lg text-sm sm:text-base text-white/90 leading-relaxed">
              Real-time scores, fixtures &amp; league updates — plus{' '}
              <span className="font-semibold text-[#FF9D00]">exclusive daily prediction tips</span>{' '}
              shared directly on WhatsApp.
            </p>

            <div className="mt-4 sm:mt-5 grid grid-cols-[1.45fr_1fr] sm:flex sm:flex-row sm:items-center gap-2.5 sm:gap-3">
              <WhatsAppButton
                size="lg"
                className="w-full sm:w-auto !px-3 sm:!px-6 !py-3 sm:!py-3.5 !text-xs sm:!text-base whitespace-nowrap"
              />
              <Link
                to="/matches"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#102344]/90 backdrop-blur-sm border border-white/20 px-3 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white whitespace-nowrap hover:border-[#087BFF] hover:bg-[#17305c] transition-colors"
              >
                <span>Live Scores</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#087BFF] shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Top Matches Today */}
      <section aria-labelledby="top-matches-heading">
        <div className="mb-3 flex items-center justify-between gap-2 px-4 sm:px-0">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#FF9D00]" />
            <h2
              id="top-matches-heading"
              className="font-[var(--font-display)] text-lg sm:text-xl font-extrabold text-white"
            >
              Top Matches Today
            </h2>
          </div>
          <Link
            to="/matches"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#087BFF] hover:text-[#60A5FA]"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 sm:gap-3.5">
          {topMatchesToday.map((match) => (
            <MatchCard key={match.id} match={match} variant="featured" />
          ))}
        </div>
      </section>

      {/* 3. Featured Leagues Strip */}
      <section aria-labelledby="featured-leagues-heading">
        <div className="mb-3 flex items-center justify-between gap-2 px-4 sm:px-0">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#FF9D00]" />
            <h2
              id="featured-leagues-heading"
              className="font-[var(--font-display)] text-lg sm:text-xl font-extrabold text-white"
            >
              Featured Leagues
            </h2>
          </div>
          <Link
            to="/leagues"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#087BFF] hover:text-[#60A5FA]"
          >
            <span>All Leagues</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:px-0 pb-1">
          <button
            type="button"
            onClick={() => setSelectedLeague('all')}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
              selectedLeague === 'all'
                ? 'bg-[#087BFF] border-[#087BFF] text-white'
                : 'bg-[#102344] border-white/[0.08] text-[#A9B8CC] hover:text-white hover:border-[#087BFF]/40'
            }`}
          >
            All Competitions
          </button>
          {LEAGUES.map((league) => (
            <button
              key={league.id}
              type="button"
              onClick={() =>
                setSelectedLeague((prev) => (prev === league.id ? 'all' : league.id))
              }
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                selectedLeague === league.id
                  ? 'bg-[#087BFF] border-[#087BFF] text-white'
                  : 'bg-[#102344] border-white/[0.08] text-white hover:border-[#087BFF]/40'
              }`}
            >
              <LeagueBadge leagueId={league.id} size="sm" />
              <span>{league.shortName}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Safe Top Leaderboard Ad (Desktop 728x90 / 970x90, Mobile 320x100) */}
      <AdSlot
        slotId={AD_SLOTS.homeDashboardTop.id}
        adSlotId={AD_SLOTS.homeDashboardTop.adSlotId}
        format="leaderboard"
        desktopSize={AD_SLOTS.homeDashboardTop.desktopSize}
        mobileSize={AD_SLOTS.homeDashboardTop.mobileSize}
      />

      {/* 4. Wide Dashboard Grid: Main Full-Width Fixtures + Prediction Tips + Right Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* Left Main Column */}
        <div className="space-y-6 min-w-0">
          {/* Full-width Live Scores & Fixtures */}
          <section
            aria-labelledby="live-scores-heading"
            className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <h2
                  id="live-scores-heading"
                  className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white"
                >
                  Live Scores &amp; Fixtures
                </h2>
                <LiveBadge />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'ALL', label: 'All' },
                    { id: 'LIVE', label: 'Live' },
                    { id: 'UPCOMING', label: 'Upcoming' },
                    { id: 'FT', label: 'Finished' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      statusFilter === tab.id
                        ? 'bg-[#087BFF] text-white'
                        : 'bg-[#102344] text-[#A9B8CC] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {groupedMatches.length > 0 ? (
              <div>
                {groupedMatches.map(({ league, matches }) => (
                  <div key={league.id}>
                    <div className="flex items-center justify-between bg-[#0B1B38] px-4 sm:px-5 py-2.5 border-b border-white/[0.06]">
                      <Link
                        to={`/standings?league=${league.id}`}
                        className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors"
                      >
                        <LeagueBadge leagueId={league.id} size="sm" />
                        <span className="text-xs sm:text-sm font-bold text-white">
                          {league.shortName}
                        </span>
                        <span className="text-xs text-[#A9B8CC] hidden sm:inline">
                          • {league.country}
                        </span>
                      </Link>
                      <Link
                        to={`/standings?league=${league.id}`}
                        className="text-xs font-semibold text-[#087BFF] hover:text-[#60A5FA]"
                      >
                        Table &rarr;
                      </Link>
                    </div>
                    <div>
                      {matches.map((match) => (
                        <MatchCard key={match.id} match={match} variant="list-item" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-sm text-[#A9B8CC]">
                No matches match the current filter.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('ALL');
                    setSelectedLeague('all');
                  }}
                  className="font-semibold text-[#087BFF] underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </section>

          {/* Safe In-Feed Ad between Live Scores and WhatsApp Tips */}
          <AdSlot
            slotId={AD_SLOTS.homeInFeed.id}
            adSlotId={AD_SLOTS.homeInFeed.adSlotId}
            format="infeed"
            desktopSize={AD_SLOTS.homeInFeed.desktopSize}
            mobileSize={AD_SLOTS.homeInFeed.mobileSize}
          />

          {/* Today's Prediction Tips Panel */}
          <PredictionTipsPanel />

          {/* Mid-page WhatsApp Prediction & Alerts Banner */}
          <WhatsAppInlineBanner />

          {/* Full-width Upcoming Fixtures */}
          <section
            aria-labelledby="upcoming-fixtures-heading"
            className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#087BFF]" />
                <h2
                  id="upcoming-fixtures-heading"
                  className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white"
                >
                  Upcoming Fixtures
                </h2>
              </div>
              <Link
                to="/matches?tab=UPCOMING"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#087BFF] hover:text-[#60A5FA]"
              >
                <span>Full Schedule</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div>
              {upcomingMatches.map((match) => (
                <MatchCard key={match.id} match={match} variant="list-item" />
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Latest News & WhatsApp Promotions */}
        <aside aria-label="Latest News and Updates" className="space-y-5 min-w-0">
          <div className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-[#087BFF]" />
                <h2 className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
                  Latest News
                </h2>
              </div>
              <Link
                to="/news"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#087BFF] hover:text-[#60A5FA]"
              >
                <span>See All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="sm:p-4 sm:space-y-3">
              <NewsCard article={leadNews} variant="grid" />
              <div className="overflow-hidden sm:rounded-xl border-t sm:border border-white/[0.08]">
                {secondaryNews.map((article) => (
                  <NewsCard key={article.id} article={article} variant="compact" />
                ))}
              </div>
            </div>
          </div>

          {/* Safe Right-Rail MREC Ad (300x250) buffered from WhatsApp CTAs */}
          <AdSlot
            slotId={AD_SLOTS.homeSidebarMrec.id}
            adSlotId={AD_SLOTS.homeSidebarMrec.adSlotId}
            format="mrec"
            desktopSize={AD_SLOTS.homeSidebarMrec.desktopSize}
            mobileSize={AD_SLOTS.homeSidebarMrec.mobileSize}
          />

          <WhatsAppSidebarCards />
        </aside>
      </div>

      {/* 5. Dedicated Full-Width WhatsApp Prediction & Community Section */}
      <WhatsAppCommunitySection />
    </div>
  );
};
