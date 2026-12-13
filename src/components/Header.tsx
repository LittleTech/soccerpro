import React, { useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LEAGUES } from '../data/footballData';
import { LeagueBadge, SoccerProLogo } from './icons/FootballCrests';
import { WhatsAppButton } from './WhatsAppCTA';

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/matches', label: 'Matches' },
  { to: '/leagues', label: 'Leagues', hasDropdown: true },
  { to: '/standings', label: 'Standings' },
  { to: '/news', label: 'News' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leaguesOpen, setLeaguesOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#061329]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="shrink-0">
          <SoccerProLogo />
        </Link>

        {/* Desktop horizontal navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setLeaguesOpen(true)}
                onMouseLeave={() => setLeaguesOpen(false)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive || location.pathname.startsWith('/leagues')
                        ? 'bg-[#087BFF] text-white'
                        : 'text-[#A9B8CC] hover:bg-[#102344] hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                </NavLink>
                {leaguesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-64">
                    <div className="rounded-2xl bg-[#0B1B38] border border-white/10 p-2 shadow-xl">
                      {LEAGUES.map((league) => (
                        <Link
                          key={league.id}
                          to={`/standings?league=${league.id}`}
                          onClick={() => setLeaguesOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#A9B8CC] hover:bg-[#102344] hover:text-white transition-colors"
                        >
                          <LeagueBadge leagueId={league.id} size="sm" />
                          <div className="min-w-0">
                            <div className="truncate text-white font-semibold text-xs">
                              {league.shortName}
                            </div>
                            <div className="text-[10px] text-[#A9B8CC]">{league.country}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#087BFF] text-white'
                      : 'text-[#A9B8CC] hover:bg-[#102344] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        {/* Actions: Search + WhatsApp CTA + Mobile hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search matches, teams, and leagues"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102344] border border-white/10 text-[#A9B8CC] hover:text-white hover:border-[#087BFF]/50 transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <div className="hidden md:block">
            <WhatsAppButton size="sm" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-[#102344] border border-white/10 text-white hover:border-[#087BFF]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/[0.08] bg-[#0B1B38] px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#087BFF] text-white'
                      : 'text-[#A9B8CC] hover:bg-[#102344] hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <NavLink
              to="/community"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#00C853] text-white'
                    : 'text-[#00C853] hover:bg-[#102344]'
                }`
              }
            >
              <span>WhatsApp Community</span>
            </NavLink>
          </nav>
          <div className="mt-4 pt-3 border-t border-white/[0.08]">
            <WhatsAppButton fullWidth size="md" />
          </div>
        </div>
      )}
    </header>
  );
};
