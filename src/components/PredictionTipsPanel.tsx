import React from 'react';
import { Lock, Sparkles } from 'lucide-react';
import { WHATSAPP_INVITE_URL } from '../config/site';
import { LEAGUES_BY_ID, MATCHES, TEAMS } from '../data/footballData';
import { LeagueBadge, TeamCrest } from './icons/FootballCrests';
import { WhatsAppButton } from './WhatsAppCTA';

export const PredictionTipsPanel: React.FC = () => {
  const featuredUpcoming = MATCHES.filter((m) => m.status === 'UPCOMING').slice(0, 4);

  return (
    <section
      aria-labelledby="whatsapp-tips-heading"
      className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-[#00C853]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 border-b border-white/[0.08] bg-gradient-to-r from-[#102344] to-[#0B1B38]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF9D00]/15 text-[#FF9D00]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="whatsapp-tips-heading"
              className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white"
            >
              Daily Match Prediction Tips
            </h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00C853]/15 border border-[#00C853]/35 px-2.5 py-1 text-[11px] font-bold text-[#00C853]">
          <Lock className="h-3 w-3" />
          WhatsApp Exclusive
        </span>
      </div>

      <div className="divide-y divide-white/[0.06]">
        {featuredUpcoming.map((match) => {
          const home = TEAMS[match.homeTeamId];
          const away = TEAMS[match.awayTeamId];
          const league = LEAGUES_BY_ID[match.leagueId];
          if (!home || !away || !league) return null;

          return (
            <a
              key={match.id}
              href={WHATSAPP_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#102344] hover:bg-[#16305B] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <LeagueBadge leagueId={league.id} size="sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <TeamCrest
                      code={home.code}
                      primaryColor={home.primaryColor}
                      secondaryColor={home.secondaryColor}
                      size="xs"
                    />
                    <span className="truncate">{home.shortName}</span>
                    <span className="text-[#A9B8CC] font-normal">vs</span>
                    <TeamCrest
                      code={away.code}
                      primaryColor={away.primaryColor}
                      secondaryColor={away.secondaryColor}
                      size="xs"
                    />
                    <span className="truncate">{away.shortName}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-[#A9B8CC]">
                    <span>{league.shortName}</span>
                    <span>•</span>
                    <span className="tabular-nums">
                      {match.dateLabel} {match.kickoffTime}
                    </span>
                  </div>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#00C853]/15 border border-[#00C853]/35 px-3 py-1.5 text-[11px] font-extrabold text-[#00C853] group-hover:bg-[#00C853] group-hover:text-white transition-colors">
                <Lock className="h-3 w-3" />
                <span>Tip on WhatsApp</span>
              </span>
            </a>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0B1B38] px-4 sm:px-5 py-3.5 border-t border-white/[0.08]">
        <p className="text-xs text-[#A9B8CC]">
          All match prediction tips &amp; daily picks are shared directly in our WhatsApp channel — never posted on the site.
        </p>
        <WhatsAppButton label="Get Tips on WhatsApp" size="sm" className="shrink-0" />
      </div>
    </section>
  );
};
