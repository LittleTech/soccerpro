import React from 'react';
import { Home, Newspaper, Shield, Trophy, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { WHATSAPP_INVITE_URL } from '../config/site';
import { WhatsAppIcon } from './WhatsAppCTA';

const BOTTOM_TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/matches', label: 'Matches', icon: Trophy },
  { to: '/standings', label: 'Standings', icon: Shield },
  { to: '/news', label: 'News', icon: Newspaper },
  { to: '/community', label: 'Community', icon: Users },
];

export const MobileBottomNav: React.FC = () => (
  <>
    {/* Floating WhatsApp CTA on mobile */}
    <a
      href={WHATSAPP_INVITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Join Our WhatsApp"
      className="fixed bottom-20 right-4 z-40 lg:hidden flex items-center gap-2 rounded-full bg-[#00C853] px-4 py-3 text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(0,200,83,0.45)] active:scale-95 transition-transform"
    >
      <WhatsAppIcon className="h-4 w-4" />
      <span>WhatsApp</span>
    </a>

    {/* Fixed Mobile Bottom Navigation */}
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-white/10 bg-[#0B1B38]/95 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {BOTTOM_TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#087BFF]' : 'text-[#A9B8CC] hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-[#087BFF]/15 text-[#087BFF]' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  </>
);
