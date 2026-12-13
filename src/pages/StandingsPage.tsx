import React, { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { LEAGUES, LEAGUES_BY_ID, STANDINGS, TEAMS, TOP_SCORERS } from '../data/footballData';
import { AD_SLOTS } from '../config/ads';
import { AdSlot } from '../components/AdSlot';
import { LeagueBadge, TeamCrest } from '../components/icons/FootballCrests';
import { WhatsAppSidebarCards } from '../components/WhatsAppBanners';
import { LeagueId } from '../types/football';

export const StandingsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramLeague = searchParams.get('league') as LeagueId | null;
  const [selectedLeague, setSelectedLeague] = useState<LeagueId>(
    paramLeague && LEAGUES_BY_ID[paramLeague] ? paramLeague : 'premier-league',
  );

  useEffect(() => {
    if (paramLeague && LEAGUES_BY_ID[paramLeague]) {
      setSelectedLeague(paramLeague);
    }
  }, [paramLeague]);

  const handleSelectLeague = (id: LeagueId) => {
    setSelectedLeague(id);
    setSearchParams({ league: id });
  };

  const table = STANDINGS[selectedLeague] ?? [];
  const scorers = TOP_SCORERS[selectedLeague] ?? [];
  const league = LEAGUES_BY_ID[selectedLeague];

  return (
    <div className="space-y-6">
      <div className="px-4 sm:px-0 pt-4 sm:pt-0">
        <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white">
          League Standings
        </h1>
        <p className="mt-1 text-sm text-[#A9B8CC]">
          Live tables, goal difference, recent form, and golden boot leaders.
        </p>
      </div>

      {/* Horizontally scrollable league selector */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:px-0 pb-1">
        {LEAGUES.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => handleSelectLeague(l.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
              selectedLeague === l.id
                ? 'bg-[#087BFF] border-[#087BFF] text-white'
                : 'bg-[#102344] border-white/[0.08] text-[#A9B8CC] hover:text-white'
            }`}
          >
            <LeagueBadge leagueId={l.id} size="sm" />
            <span>{l.shortName}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
        {/* Standings Table */}
        <section className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <LeagueBadge leagueId={league.id} size="sm" />
              <h2 className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
                {league.name}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#A9B8CC]">
              Matchday {league.matchday}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] font-bold uppercase tracking-wider text-[#A9B8CC]">
                  <th className="py-3 pl-4 pr-2 w-10">#</th>
                  <th className="py-3 px-2">Team</th>
                  <th className="py-3 px-2 text-center">P</th>
                  <th className="py-3 px-2 text-center hidden sm:table-cell">W</th>
                  <th className="py-3 px-2 text-center hidden sm:table-cell">D</th>
                  <th className="py-3 px-2 text-center hidden sm:table-cell">L</th>
                  <th className="py-3 px-2 text-center">GD</th>
                  <th className="py-3 pl-2 pr-4 text-right">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {table.map((row) => {
                  const team = TEAMS[row.teamId];
                  const gd = row.gf - row.ga;
                  const zoneBorder =
                    row.zone === 'ucl'
                      ? 'border-l-3 border-l-[#087BFF]'
                      : row.zone === 'uel'
                        ? 'border-l-3 border-l-[#FF9D00]'
                        : '';
                  return (
                    <tr
                      key={row.teamId}
                      className={`hover:bg-[#102344]/80 transition-colors ${zoneBorder}`}
                    >
                      <td className="py-3 pl-4 pr-2 font-bold text-[#A9B8CC] tabular-nums">
                        {row.position}
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <TeamCrest
                            code={team.code}
                            primaryColor={team.primaryColor}
                            secondaryColor={team.secondaryColor}
                            size="xs"
                          />
                          <span className="truncate font-semibold text-white">
                            {team.shortName}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center text-[#A9B8CC] tabular-nums">
                        {row.played}
                      </td>
                      <td className="py-3 px-2 text-center text-[#A9B8CC] tabular-nums hidden sm:table-cell">
                        {row.won}
                      </td>
                      <td className="py-3 px-2 text-center text-[#A9B8CC] tabular-nums hidden sm:table-cell">
                        {row.drawn}
                      </td>
                      <td className="py-3 px-2 text-center text-[#A9B8CC] tabular-nums hidden sm:table-cell">
                        {row.lost}
                      </td>
                      <td className="py-3 px-2 text-center font-medium text-[#A9B8CC] tabular-nums">
                        {gd > 0 ? `+${gd}` : gd}
                      </td>
                      <td className="py-3 pl-2 pr-4 text-right font-extrabold text-white tabular-nums">
                        {row.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.06] px-4 py-3 text-[11px] text-[#A9B8CC]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#087BFF]" />
              Champions League
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#FF9D00]" />
              Europa League
            </span>
          </div>
        </section>

        {/* Top Scorers + WhatsApp Sidebar */}
        <aside className="space-y-5">
          <section className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] p-4 sm:p-5">
            <div className="mb-3.5 flex items-center gap-2">
              <Award className="h-5 w-5 text-[#FF9D00]" />
              <h2 className="font-[var(--font-display)] text-lg font-extrabold text-white">
                Top Scorers
              </h2>
            </div>

            <div className="space-y-2">
              {scorers.map((s) => {
                const team = TEAMS[s.teamId];
                return (
                  <div
                    key={s.player}
                    className="flex items-center justify-between rounded-xl bg-[#102344] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-xs font-extrabold text-[#A9B8CC] tabular-nums">
                        {s.rank}
                      </span>
                      <TeamCrest
                        code={team.code}
                        primaryColor={team.primaryColor}
                        secondaryColor={team.secondaryColor}
                        size="xs"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs sm:text-sm font-bold text-white">
                          {s.player}
                        </div>
                        <div className="text-[11px] text-[#A9B8CC]">{team.shortName}</div>
                      </div>
                    </div>
                    <div className="text-right tabular-nums">
                      <div className="text-sm font-extrabold text-white">{s.goals}</div>
                      <div className="text-[10px] text-[#A9B8CC]">{s.assists} ast</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <AdSlot
            slotId={AD_SLOTS.standingsSidebarMrec.id}
            adSlotId={AD_SLOTS.standingsSidebarMrec.adSlotId}
            format="mrec"
            desktopSize={AD_SLOTS.standingsSidebarMrec.desktopSize}
            mobileSize={AD_SLOTS.standingsSidebarMrec.mobileSize}
          />

          <WhatsAppSidebarCards />
        </aside>
      </div>
    </div>
  );
};
