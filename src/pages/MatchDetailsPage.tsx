import React, { useState } from 'react';
import { ArrowLeft, Lock, MapPin, ShieldAlert, UserCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LEAGUES_BY_ID, MATCHES, TEAMS } from '../data/footballData';
import { AD_SLOTS } from '../config/ads';
import { AdSlot } from '../components/AdSlot';
import { LeagueBadge, TeamCrest } from '../components/icons/FootballCrests';
import { LiveBadge } from '../components/MatchCard';
import { WhatsAppInlineBanner } from '../components/WhatsAppBanners';
import { WhatsAppButton } from '../components/WhatsAppCTA';

type DetailTab = 'stats' | 'lineups' | 'events' | 'h2h';

export const MatchDetailsPage: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const match = MATCHES.find((m) => m.id === matchId) ?? MATCHES[0];
  const [activeTab, setActiveTab] = useState<DetailTab>('stats');

  const home = TEAMS[match.homeTeamId];
  const away = TEAMS[match.awayTeamId];
  const league = LEAGUES_BY_ID[match.leagueId];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-4 sm:px-0 pt-4 sm:pt-0">
        <Link
          to="/matches"
          className="inline-flex items-center gap-2 rounded-full bg-[#102344] border border-white/10 px-4 py-2 text-xs font-bold text-[#A9B8CC] hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Matches</span>
        </Link>
        <Link
          to={`/standings?league=${league.id}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#087BFF] hover:text-[#60A5FA]"
        >
          <LeagueBadge leagueId={league.id} size="sm" />
          <span>View {league.shortName} Table</span>
        </Link>
      </div>

      {/* Match Header Scoreboard */}
      <section className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/10 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[#A9B8CC]">
          <LeagueBadge leagueId={league.id} size="sm" />
          <span className="text-white">{league.name}</span>
          <span>•</span>
          <span>Matchday {league.matchday}</span>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">
          <div className="flex flex-col items-center text-center gap-2.5">
            <TeamCrest
              code={home.code}
              primaryColor={home.primaryColor}
              secondaryColor={home.secondaryColor}
              size="lg"
            />
            <div className="font-[var(--font-display)] text-sm sm:text-xl font-extrabold text-white">
              {home.name}
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            {match.status === 'UPCOMING' ? (
              <>
                <div className="tabular-nums font-[var(--font-display)] text-2xl sm:text-4xl font-extrabold text-white">
                  {match.kickoffTime}
                </div>
                <span className="mt-2 rounded-full bg-[#087BFF]/20 px-3 py-1 text-xs font-bold text-[#60A5FA]">
                  {match.dateLabel}
                </span>
              </>
            ) : (
              <>
                <div className="tabular-nums font-[var(--font-display)] text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {match.homeScore} <span className="text-[#A9B8CC]/60">-</span> {match.awayScore}
                </div>
                <div className="mt-2.5">
                  {match.status === 'LIVE' ? (
                    <LiveBadge minute={match.minute} />
                  ) : (
                    <span className="rounded-full bg-[#102344] border border-white/10 px-3 py-1 text-xs font-bold text-[#A9B8CC]">
                      Full Time
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col items-center text-center gap-2.5">
            <TeamCrest
              code={away.code}
              primaryColor={away.primaryColor}
              secondaryColor={away.secondaryColor}
              size="lg"
            />
            <div className="font-[var(--font-display)] text-sm sm:text-xl font-extrabold text-white">
              {away.name}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-white/[0.07] text-xs text-[#A9B8CC]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#087BFF]" />
            {match.venue}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <UserCheck className="h-3.5 w-3.5 text-[#FF9D00]" />
            Referee: {match.referee}
          </span>
        </div>
      </section>

      {/* WhatsApp-Exclusive Prediction Teaser */}
      <section
        aria-label="WhatsApp Prediction Tips"
        className="w-full rounded-none sm:rounded-2xl bg-gradient-to-r from-[#0B1B38] via-[#0F2448] to-[#0B1B38] border-y sm:border border-[#00C853]/35 p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00C853]/15 border border-[#00C853]/30 text-[#00C853]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-[var(--font-display)] text-sm sm:text-base font-extrabold text-white">
                Looking for our {home.shortName} vs {away.shortName} prediction tip?
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#A9B8CC]">
                Match predictions and daily picks are shared exclusively on our WhatsApp channel — never posted on the site.
              </p>
            </div>
          </div>
          <WhatsAppButton label="Get Tip on WhatsApp" size="sm" className="shrink-0" />
        </div>
      </section>

      {/* Tabs */}
      <div className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] overflow-hidden">
        <div className="flex border-b border-white/[0.08] overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'stats', label: 'Stats' },
              { id: 'lineups', label: 'Lineups' },
              { id: 'events', label: 'Events' },
              { id: 'h2h', label: 'H2H' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[90px] px-4 py-3.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#087BFF] bg-[#102344]/60 text-white'
                  : 'border-transparent text-[#A9B8CC] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6">
          {activeTab === 'stats' && (
            <div className="space-y-4">
              {match.stats && match.stats.length > 0 ? (
                match.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold tabular-nums">
                      <span className="text-white">{stat.home}</span>
                      <span className="text-[#A9B8CC] font-semibold">{stat.label}</span>
                      <span className="text-white">{stat.away}</span>
                    </div>
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#102344]">
                      <div
                        className="bg-[#087BFF] transition-all duration-300"
                        style={{ width: `${stat.homePct}%` }}
                      />
                      <div
                        className="bg-[#FF9D00] transition-all duration-300"
                        style={{ width: `${100 - stat.homePct}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-[#A9B8CC]">
                  Live match statistics will populate as soon as kickoff begins.
                </p>
              )}
            </div>
          )}

          {activeTab === 'lineups' && (
            <div>
              {match.lineups ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between rounded-xl bg-[#102344] px-3.5 py-2.5">
                      <span className="text-sm font-bold text-white">{home.shortName}</span>
                      <span className="text-xs font-bold text-[#087BFF]">
                        {match.lineups.homeFormation}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {match.lineups.homeXI.map((player) => (
                        <div
                          key={player.number}
                          className="flex items-center justify-between rounded-lg bg-[#102344]/60 px-3 py-2 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 text-center font-bold text-[#087BFF] tabular-nums">
                              {player.number}
                            </span>
                            <span className="font-semibold text-white">{player.name}</span>
                          </div>
                          <span className="text-[11px] font-bold text-[#A9B8CC]">
                            {player.position}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center justify-between rounded-xl bg-[#102344] px-3.5 py-2.5">
                      <span className="text-sm font-bold text-white">{away.shortName}</span>
                      <span className="text-xs font-bold text-[#FF9D00]">
                        {match.lineups.awayFormation}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {match.lineups.awayXI.map((player) => (
                        <div
                          key={player.number}
                          className="flex items-center justify-between rounded-lg bg-[#102344]/60 px-3 py-2 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 text-center font-bold text-[#FF9D00] tabular-nums">
                              {player.number}
                            </span>
                            <span className="font-semibold text-white">{player.name}</span>
                          </div>
                          <span className="text-[11px] font-bold text-[#A9B8CC]">
                            {player.position}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="py-6 text-center text-sm text-[#A9B8CC]">
                  Confirmed starting lineups are announced 60 minutes before kickoff. Join our WhatsApp channel for instant lineup drops.
                </p>
              )}
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-2.5">
              {match.events && match.events.length > 0 ? (
                match.events.map((ev) => (
                  <div
                    key={ev.id}
                    className={`flex items-center justify-between rounded-xl bg-[#102344] px-3.5 py-2.5 text-xs sm:text-sm ${
                      ev.team === 'away' ? 'flex-row-reverse text-right' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-[#061329] px-2 py-1 text-xs font-extrabold text-[#FF9D00] tabular-nums">
                        {ev.minute}&apos;
                      </span>
                      <div>
                        <div className="font-bold text-white">
                          {ev.type === 'goal' && '⚽ '}
                          {ev.type === 'yellow' && '🟨 '}
                          {ev.type === 'red' && '🟥 '}
                          {ev.type === 'sub' && '🔄 '}
                          {ev.player}
                        </div>
                        {ev.assistOrSub && (
                          <div className="text-[11px] text-[#A9B8CC]">
                            {ev.type === 'goal' ? `Assist: ${ev.assistOrSub}` : `Off: ${ev.assistOrSub}`}
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold uppercase text-[#A9B8CC]">
                      {ev.team === 'home' ? home.code : away.code}
                    </span>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center gap-2 py-6 text-center text-sm text-[#A9B8CC]">
                  <ShieldAlert className="h-5 w-5 text-[#087BFF]" />
                  <span>No match events recorded yet.</span>
                </div>
              )}
            </div>
          )}

          {activeTab === 'h2h' && (
            <div className="space-y-2.5">
              {match.h2h && match.h2h.length > 0 ? (
                match.h2h.map((past, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl bg-[#102344] px-4 py-3 text-xs sm:text-sm"
                  >
                    <div>
                      <div className="font-semibold text-white">
                        {past.homeTeam} vs {past.awayTeam}
                      </div>
                      <div className="text-[11px] text-[#A9B8CC]">
                        {past.competition} • {past.date}
                      </div>
                    </div>
                    <span className="rounded-lg bg-[#061329] px-3 py-1 font-extrabold text-white tabular-nums">
                      {past.score}
                    </span>
                  </div>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-[#A9B8CC]">
                  Head-to-head history is available on matchday kickoffs.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <AdSlot
        slotId={AD_SLOTS.matchDetailBottom.id}
        adSlotId={AD_SLOTS.matchDetailBottom.adSlotId}
        format="infeed"
        desktopSize={AD_SLOTS.matchDetailBottom.desktopSize}
        mobileSize={AD_SLOTS.matchDetailBottom.mobileSize}
      />

      <WhatsAppInlineBanner
        title={`Get Instant Goal Alerts for ${home.shortName} vs ${away.shortName}`}
        subtitle="Never miss a key moment — receive live match updates, highlights, and post-match stats directly on WhatsApp."
      />
    </div>
  );
};
