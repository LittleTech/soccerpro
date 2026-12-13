import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEAGUES, MATCHES, STANDINGS, TEAMS } from '../data/footballData';
import { LeagueBadge, TeamCrest } from '../components/icons/FootballCrests';
import { WhatsAppInlineBanner } from '../components/WhatsAppBanners';

export const LeaguesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="px-4 sm:px-0 pt-4 sm:pt-0">
        <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white">
          Football Leagues &amp; Competitions
        </h1>
        <p className="mt-1 text-sm text-[#A9B8CC]">
          Explore standings, top scorers, and matchdays across Europe&apos;s premier competitions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 sm:gap-4">
        {LEAGUES.map((league) => {
          const table = STANDINGS[league.id] ?? [];
          const leader = table[0];
          const leaderTeam = leader ? TEAMS[leader.teamId] : null;
          const liveCount = MATCHES.filter(
            (m) => m.leagueId === league.id && m.status === 'LIVE',
          ).length;

          return (
            <Link
              key={league.id}
              to={`/standings?league=${league.id}`}
              className="group flex w-full flex-col justify-between rounded-none sm:rounded-2xl bg-[#102344] border-y sm:border border-white/[0.08] p-4 sm:p-5 hover:border-[#087BFF]/60 hover:bg-[#132950] transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <LeagueBadge leagueId={league.id} size="md" />
                    <div>
                      <h2 className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
                        {league.shortName}
                      </h2>
                      <p className="text-xs text-[#A9B8CC]">
                        {league.country} • Season {league.season}
                      </p>
                    </div>
                  </div>
                  {liveCount > 0 && (
                    <span className="rounded-full bg-[#FF3030] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {liveCount} LIVE
                    </span>
                  )}
                </div>

                {leaderTeam && leader && (
                  <div className="mt-5 flex items-center justify-between rounded-xl bg-[#0B1B38] p-3 border border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <Trophy className="h-4 w-4 text-[#FF9D00]" />
                      <TeamCrest
                        code={leaderTeam.code}
                        primaryColor={leaderTeam.primaryColor}
                        secondaryColor={leaderTeam.secondaryColor}
                        size="xs"
                      />
                      <span className="text-xs font-bold text-white">
                        1st: {leaderTeam.shortName}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold text-[#087BFF] tabular-nums">
                      {leader.points} pts
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-semibold text-[#087BFF]">
                <span>Matchday {league.matchday}</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Standings &amp; Fixtures <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <WhatsAppInlineBanner />
    </div>
  );
};
