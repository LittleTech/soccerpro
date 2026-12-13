import React from 'react';
import { Link } from 'react-router-dom';
import { LEAGUES } from '../data/footballData';
import { SoccerProLogo } from './icons/FootballCrests';
import { WhatsAppButton } from './WhatsAppCTA';

export const Footer: React.FC = () => (
  <footer className="mt-10 border-t border-white/[0.08] bg-[#0B1B38] pb-24 lg:pb-10 pt-10">
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <SoccerProLogo />
          <p className="text-xs sm:text-sm text-[#A9B8CC] leading-relaxed">
            Real-time football scores, match analytics, standings, and breaking headlines — engineered for speed on mobile and desktop.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#A9B8CC]">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/matches" className="hover:text-white transition-colors">
                Live Matches &amp; Fixtures
              </Link>
            </li>
            <li>
              <Link to="/standings" className="hover:text-white transition-colors">
                League Standings
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-white transition-colors">
                Football News
              </Link>
            </li>
            <li>
              <Link to="/community" className="hover:text-white transition-colors">
                WhatsApp Community
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Top Leagues</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#A9B8CC]">
            {LEAGUES.slice(0, 5).map((league) => (
              <li key={league.id}>
                <Link
                  to={`/standings?league=${league.id}`}
                  className="hover:text-white transition-colors"
                >
                  {league.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Matchday Alerts
          </h4>
          <p className="mt-3 text-xs sm:text-sm text-[#A9B8CC] leading-relaxed">
            Join our WhatsApp channel for instant goal flashes, confirmed lineups, and breaking news.
          </p>
          <div className="mt-4">
            <WhatsAppButton size="sm" />
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A9B8CC]">
        <p>&copy; {new Date().getFullYear()} SoccerPro. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms of Use
          </Link>
        </div>
      </div>
    </div>
  </footer>
);
