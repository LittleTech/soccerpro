import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LEAGUES, LEAGUES_BY_ID, MATCHES, NEWS_ARTICLES, TEAMS } from '../data/footballData';
import { LeagueBadge, TeamCrest } from './icons/FootballCrests';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matches: MATCHES.slice(0, 4),
        leagues: LEAGUES.slice(0, 4),
        news: NEWS_ARTICLES.slice(0, 2),
      };
    }

    return {
      matches: MATCHES.filter((m) => {
        const home = TEAMS[m.homeTeamId];
        const away = TEAMS[m.awayTeamId];
        const league = LEAGUES_BY_ID[m.leagueId];
        return (
          home?.name.toLowerCase().includes(q) ||
          away?.name.toLowerCase().includes(q) ||
          league?.name.toLowerCase().includes(q)
        );
      }).slice(0, 5),
      leagues: LEAGUES.filter(
        (l) => l.name.toLowerCase().includes(q) || l.country.toLowerCase().includes(q),
      ),
      news: NEWS_ARTICLES.filter(
        (n) => n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q),
      ).slice(0, 3),
    };
  }, [query]);

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search SoccerPro"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-[#0B1B38] border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-5 w-5 text-[#087BFF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teams, matches, leagues, or news..."
            className="w-full bg-transparent text-sm text-white placeholder-[#A9B8CC] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[#A9B8CC] hover:bg-[#102344] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.matches.length > 0 && (
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#A9B8CC]">
                Matches
              </div>
              <div className="space-y-1.5">
                {results.matches.map((m) => {
                  const home = TEAMS[m.homeTeamId];
                  const away = TEAMS[m.awayTeamId];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => go(`/matches/${m.id}`)}
                      className="flex w-full items-center justify-between rounded-xl bg-[#102344] px-3 py-2.5 text-left hover:bg-[#17305c] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <TeamCrest
                          code={home.code}
                          primaryColor={home.primaryColor}
                          secondaryColor={home.secondaryColor}
                          size="xs"
                        />
                        <span className="truncate text-xs font-semibold text-white">
                          {home.shortName} vs {away.shortName}
                        </span>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#A9B8CC] tabular-nums">
                        {m.status === 'UPCOMING'
                          ? m.kickoffTime
                          : `${m.homeScore} - ${m.awayScore}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.leagues.length > 0 && (
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#A9B8CC]">
                Leagues
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.leagues.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => go(`/standings?league=${l.id}`)}
                    className="flex items-center gap-2.5 rounded-xl bg-[#102344] px-3 py-2 text-left hover:bg-[#17305c] transition-colors cursor-pointer"
                  >
                    <LeagueBadge leagueId={l.id} size="sm" />
                    <span className="text-xs font-semibold text-white">{l.shortName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.news.length > 0 && (
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#A9B8CC]">
                Latest News
              </div>
              <div className="space-y-1.5">
                {results.news.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => go(`/news?article=${n.id}`)}
                    className="block w-full rounded-xl bg-[#102344] px-3 py-2.5 text-left hover:bg-[#17305c] transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-white">{n.title}</div>
                    <div className="mt-0.5 text-[11px] text-[#A9B8CC]">{n.category} • {n.publishedAgo}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matches.length === 0 &&
            results.leagues.length === 0 &&
            results.news.length === 0 && (
              <p className="py-8 text-center text-sm text-[#A9B8CC]">
                No matches, leagues, or articles found for &ldquo;{query}&rdquo;.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
