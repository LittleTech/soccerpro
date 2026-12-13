import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEAGUES_BY_ID, TEAMS } from '../data/footballData';
import { Match } from '../types/football';
import { LeagueBadge, TeamCrest } from './icons/FootballCrests';

interface MatchCardProps {
  match: Match;
  variant?: 'featured' | 'row' | 'list-item';
}

export const LiveBadge: React.FC<{ minute?: number; compact?: boolean }> = ({
  minute,
  compact = false,
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded bg-[#FF3030] font-extrabold uppercase tracking-wide text-white shadow-[0_0_12px_rgba(255,48,48,0.4)] ${
      compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-white animate-live-dot" />
    <span>LIVE{minute ? ` ${minute}'` : ''}</span>
  </span>
);

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  variant = 'row',
}) => {
  const home = TEAMS[match.homeTeamId];
  const away = TEAMS[match.awayTeamId];
  const league = LEAGUES_BY_ID[match.leagueId];

  if (!home || !away || !league) return null;

  if (variant === 'featured') {
    return (
      <Link
        to={`/matches/${match.id}`}
        className="group flex w-full flex-col justify-between rounded-none sm:rounded-xl bg-gradient-to-b from-[#132950] to-[#0E2040] border-y sm:border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 transition-all duration-150 hover:border-[#087BFF]/70 hover:from-[#16305E] hover:to-[#102448]"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-2 min-w-0">
            <LeagueBadge leagueId={league.id} size="sm" />
            <span className="truncate text-xs font-bold text-white/90 group-hover:text-white transition-colors">
              {league.shortName}
            </span>
          </div>
          {match.status === 'LIVE' ? (
            <LiveBadge minute={match.minute} compact />
          ) : match.status === 'FT' ? (
            <span className="rounded bg-[#0B1B38] px-2 py-0.5 text-[10px] font-bold text-[#A9B8CC]">
              FT
            </span>
          ) : (
            <span className="rounded bg-[#087BFF]/20 px-2 py-0.5 text-[10px] font-bold text-[#60A5FA]">
              {match.dateLabel}
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-4">
          <div className="flex flex-col items-center text-center gap-2 min-w-0">
            <TeamCrest
              code={home.code}
              primaryColor={home.primaryColor}
              secondaryColor={home.secondaryColor}
              size="md"
            />
            <span className="w-full truncate text-xs sm:text-sm font-bold text-white">
              {home.shortName}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-2">
            {match.status === 'UPCOMING' ? (
              <>
                <span className="tabular-nums font-[var(--font-display)] text-xl font-extrabold text-white">
                  {match.kickoffTime}
                </span>
                <span className="text-[11px] font-medium text-[#A9B8CC]">
                  {match.dateLabel}
                </span>
              </>
            ) : (
              <>
                <div className="tabular-nums font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {match.homeScore} <span className="text-[#A9B8CC]/55">-</span> {match.awayScore}
                </div>
                <span
                  className={`mt-1 text-[11px] font-extrabold tabular-nums ${
                    match.status === 'LIVE' ? 'text-[#FF3030]' : 'text-[#A9B8CC]'
                  }`}
                >
                  {match.status === 'LIVE' ? `${match.minute}'` : 'Full Time'}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col items-center text-center gap-2 min-w-0">
            <TeamCrest
              code={away.code}
              primaryColor={away.primaryColor}
              secondaryColor={away.secondaryColor}
              size="md"
            />
            <span className="w-full truncate text-xs sm:text-sm font-bold text-white">
              {away.shortName}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/[0.07] text-[11px] text-[#A9B8CC]">
          <span className="truncate">{match.venue.split(',')[0]}</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-bold text-[#087BFF]">
            Match Centre
            <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </Link>
    );
  }

  // Full-width Flashscore/SofaScore list-item inside a grouped competition card
  if (variant === 'list-item') {
    return (
      <Link
        to={`/matches/${match.id}`}
        className="group flex w-full items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-5 py-3 border-b border-white/[0.06] last:border-b-0 bg-[#102344] hover:bg-[#16305B] transition-colors"
      >
        <div className="w-14 sm:w-16 shrink-0">
          {match.status === 'LIVE' ? (
            <span className="inline-flex items-center gap-1 rounded bg-[#FF3030] px-1.5 py-0.5 text-[10px] font-extrabold text-white tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-live-dot" />
              {match.minute}&apos;
            </span>
          ) : match.status === 'FT' ? (
            <span className="inline-flex rounded bg-[#087BFF]/20 px-2 py-0.5 text-[10px] font-bold text-[#60A5FA]">
              FT
            </span>
          ) : (
            <span className="tabular-nums text-xs font-bold text-white/90">
              {match.kickoffTime}
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className="flex items-center justify-end gap-2 min-w-0">
            <span className="truncate text-right text-xs sm:text-sm font-semibold text-white">
              {home.shortName}
            </span>
            <TeamCrest
              code={home.code}
              primaryColor={home.primaryColor}
              secondaryColor={home.secondaryColor}
              size="sm"
            />
          </div>

          <div className="min-w-[56px] text-center tabular-nums">
            {match.status === 'UPCOMING' ? (
              <span className="rounded bg-[#0B1B38] px-2.5 py-1 text-[11px] font-bold text-[#A9B8CC] border border-white/[0.06]">
                VS
              </span>
            ) : (
              <span className="inline-block rounded bg-[#0B1B38] px-2.5 py-1 text-xs sm:text-sm font-extrabold text-white border border-white/[0.06]">
                {match.homeScore} - {match.awayScore}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <TeamCrest
              code={away.code}
              primaryColor={away.primaryColor}
              secondaryColor={away.secondaryColor}
              size="sm"
            />
            <span className="truncate text-xs sm:text-sm font-semibold text-white">
              {away.shortName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline text-[11px] font-medium text-[#A9B8CC]">
            {match.status === 'UPCOMING' ? match.dateLabel : match.venue.split(',')[0]}
          </span>
          <ChevronRight className="h-4 w-4 text-[#A9B8CC] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/matches/${match.id}`}
      className="group flex w-full items-center justify-between gap-3 rounded-none sm:rounded-xl bg-[#102344] border-y sm:border border-white/[0.08] px-3.5 sm:px-5 py-3.5 transition-colors hover:border-[#087BFF]/50 hover:bg-[#16305B]"
    >
      <div className="hidden sm:flex items-center gap-2 w-40 shrink-0 min-w-0">
        <LeagueBadge leagueId={league.id} size="sm" />
        <span className="truncate text-xs font-semibold text-[#A9B8CC]">
          {league.shortName}
        </span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 flex-1 min-w-0">
        <div className="flex items-center justify-end gap-2 min-w-0">
          <span className="truncate text-right text-xs sm:text-sm font-semibold text-white">
            {home.shortName}
          </span>
          <TeamCrest
            code={home.code}
            primaryColor={home.primaryColor}
            secondaryColor={home.secondaryColor}
            size="sm"
          />
        </div>

        <div className="min-w-[60px] text-center tabular-nums rounded-md bg-[#0B1B38] px-2.5 py-1 border border-white/[0.06]">
          {match.status === 'UPCOMING' ? (
            <span className="text-xs font-bold text-white">{match.kickoffTime}</span>
          ) : (
            <span className="text-xs sm:text-sm font-extrabold text-white">
              {match.homeScore} - {match.awayScore}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <TeamCrest
            code={away.code}
            primaryColor={away.primaryColor}
            secondaryColor={away.secondaryColor}
            size="sm"
          />
          <span className="truncate text-xs sm:text-sm font-semibold text-white">
            {away.shortName}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 shrink-0 w-16 sm:w-24">
        {match.status === 'LIVE' ? (
          <LiveBadge minute={match.minute} compact />
        ) : match.status === 'FT' ? (
          <span className="rounded bg-[#087BFF]/20 px-2 py-0.5 text-[10px] font-bold text-[#60A5FA]">
            FT
          </span>
        ) : (
          <span className="text-[11px] font-semibold text-[#A9B8CC] tabular-nums">
            {match.dateLabel}
          </span>
        )}
        <ChevronRight className="hidden sm:block h-4 w-4 text-[#A9B8CC] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
      </div>
    </Link>
  );
};
