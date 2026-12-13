import React, { useMemo, useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { LEAGUES, LEAGUES_BY_ID, MATCHES, TEAMS } from '../data/footballData';
import { AD_SLOTS } from '../config/ads';
import { AdSlot } from '../components/AdSlot';
import { LeagueBadge } from '../components/icons/FootballCrests';
import { MatchCard } from '../components/MatchCard';
import { WhatsAppInlineBanner } from '../components/WhatsAppBanners';
import { LeagueId, MatchStatus } from '../types/football';

type TabFilter = 'ALL' | MatchStatus;
type DateFilter = 'All' | 'Yesterday' | 'Today' | 'Tomorrow';

export const MatchesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabFilter) || 'ALL';
  const [statusFilter, setStatusFilter] = useState<TabFilter>(initialTab);
  const [dateFilter, setDateFilter] = useState<DateFilter>('All');
  const [leagueFilter, setLeagueFilter] = useState<LeagueId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATCHES.filter((m) => {
      if (statusFilter !== 'ALL' && m.status !== statusFilter) return false;
      if (dateFilter !== 'All' && m.dateLabel !== dateFilter) return false;
      if (leagueFilter !== 'all' && m.leagueId !== leagueFilter) return false;
      if (q) {
        const home = TEAMS[m.homeTeamId]?.name.toLowerCase() ?? '';
        const away = TEAMS[m.awayTeamId]?.name.toLowerCase() ?? '';
        const league = LEAGUES_BY_ID[m.leagueId]?.name.toLowerCase() ?? '';
        return home.includes(q) || away.includes(q) || league.includes(q);
      }
      return true;
    });
  }, [statusFilter, dateFilter, leagueFilter, query]);

  const groupedByDate = useMemo(() => {
    const order: ('Today' | 'Tomorrow' | 'Yesterday')[] = ['Today', 'Tomorrow', 'Yesterday'];
    return order
      .map((label) => ({
        label,
        matches: filtered.filter((m) => m.dateLabel === label),
      }))
      .filter((g) => g.matches.length > 0);
  }, [filtered]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-0 pt-4 sm:pt-0">
        <div>
          <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white">
            Matches &amp; Live Scores
          </h1>
          <p className="mt-1 text-sm text-[#A9B8CC]">
            Follow every live kickoff, full-time scoreline, and upcoming fixture across major competitions.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9B8CC]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by team or league..."
            className="w-full rounded-xl bg-[#102344] border border-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#A9B8CC] focus:border-[#087BFF] focus:outline-none"
          />
        </div>
      </div>

      {/* Filters bar */}
      <div className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-[#087BFF] text-white'
                    : 'bg-[#102344] text-[#A9B8CC] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <Calendar className="h-4 w-4 text-[#A9B8CC] mr-1 shrink-0" />
            {(['All', 'Yesterday', 'Today', 'Tomorrow'] as const).map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setDateFilter(day)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  dateFilter === day
                    ? 'bg-[#FF9D00] text-[#061329]'
                    : 'bg-[#102344] text-[#A9B8CC] hover:text-white'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontally scrollable league selector */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={() => setLeagueFilter('all')}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
              leagueFilter === 'all'
                ? 'bg-[#087BFF] border-[#087BFF] text-white'
                : 'bg-[#102344] border-white/[0.08] text-[#A9B8CC] hover:text-white'
            }`}
          >
            All Leagues
          </button>
          {LEAGUES.map((league) => (
            <button
              key={league.id}
              type="button"
              onClick={() =>
                setLeagueFilter((prev) => (prev === league.id ? 'all' : league.id))
              }
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                leagueFilter === league.id
                  ? 'bg-[#087BFF] border-[#087BFF] text-white'
                  : 'bg-[#102344] border-white/[0.08] text-white hover:border-[#087BFF]/40'
              }`}
            >
              <LeagueBadge leagueId={league.id} size="sm" />
              <span>{league.shortName}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Full-width Match Groups */}
      {groupedByDate.length > 0 ? (
        <div className="space-y-5">
          {groupedByDate.map((group, idx) => (
            <React.Fragment key={group.label}>
              <section className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08]">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/[0.08]">
                  <h2 className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
                    {group.label}
                  </h2>
                  <span className="text-xs font-medium text-[#A9B8CC]">
                    {group.matches.length} {group.matches.length === 1 ? 'match' : 'matches'}
                  </span>
                </div>
                <div>
                  {group.matches.map((match) => (
                    <MatchCard key={match.id} match={match} variant="list-item" />
                  ))}
                </div>
              </section>

              {idx === 0 && (
                <AdSlot
                  slotId={AD_SLOTS.matchesInFeed.id}
                  adSlotId={AD_SLOTS.matchesInFeed.adSlotId}
                  format="infeed"
                  desktopSize={AD_SLOTS.matchesInFeed.desktopSize}
                  mobileSize={AD_SLOTS.matchesInFeed.mobileSize}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] p-10 text-center">
          <p className="text-sm text-[#A9B8CC]">No fixtures found matching your filters.</p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('ALL');
              setDateFilter('All');
              setLeagueFilter('all');
              setQuery('');
            }}
            className="mt-3 rounded-full bg-[#087BFF] px-5 py-2 text-xs font-bold text-white cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

      <WhatsAppInlineBanner
        title="Want Goal Alerts Before Anyone Else?"
        subtitle="Join our WhatsApp group for instant kickoff lineups, live score flashes, and final whistle highlights."
      />
    </div>
  );
};
