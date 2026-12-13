import React from 'react';
import { LeagueId } from '../../types/football';

interface BrandLogoProps {
  compact?: boolean;
}

export const SoccerProLogo: React.FC<BrandLogoProps> = ({ compact = false }) => (
  <div className="flex items-center select-none">
    <img
      src="/images/soccerpro-logo.png"
      alt="SoccerPro — Live Scores • Fixtures • Updates"
      className={`w-auto object-contain ${compact ? 'h-9' : 'h-10 sm:h-12'}`}
      width={976}
      height={276}
    />
  </div>
);

type CrestPattern = 'solid' | 'stripes' | 'sash' | 'halves' | 'hoops' | 'ring';

interface CrestConfig {
  pattern: CrestPattern;
  textColor?: string;
}

const CREST_PATTERNS: Record<string, CrestConfig> = {
  CHE: { pattern: 'ring' },
  ARS: { pattern: 'halves' },
  MCI: { pattern: 'ring' },
  LIV: { pattern: 'solid' },
  MUN: { pattern: 'halves' },
  TOT: { pattern: 'solid', textColor: '#061329' },
  EVE: { pattern: 'solid' },
  NEW: { pattern: 'stripes' },
  RMA: { pattern: 'sash', textColor: '#061329' },
  BAR: { pattern: 'stripes' },
  ATM: { pattern: 'stripes' },
  GET: { pattern: 'solid' },
  INT: { pattern: 'stripes' },
  ACM: { pattern: 'stripes' },
  JUV: { pattern: 'stripes' },
  NAP: { pattern: 'ring' },
  BAY: { pattern: 'hoops' },
  BVB: { pattern: 'ring', textColor: '#061329' },
  LEV: { pattern: 'sash' },
  PSG: { pattern: 'halves' },
  OM: { pattern: 'solid' },
};

interface TeamCrestProps {
  code: string;
  primaryColor: string;
  secondaryColor: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  xs: 'h-5 w-5 text-[7px]',
  sm: 'h-7 w-7 text-[8.5px]',
  md: 'h-10 w-10 text-[10px]',
  lg: 'h-14 w-14 text-[13px]',
};

export const TeamCrest: React.FC<TeamCrestProps> = ({
  code,
  primaryColor,
  secondaryColor,
  size = 'md',
}) => {
  const cfg = CREST_PATTERNS[code] ?? { pattern: 'solid' };
  const clipId = `crest-${code}-${size}`;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${SIZE_MAP[size]}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 44" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
        <defs>
          <clipPath id={clipId}>
            <path d="M20 2.5 L35.5 7.5 V20.5 C35.5 30.5 28.6 38.2 20 41.5 C11.4 38.2 4.5 30.5 4.5 20.5 V7.5 L20 2.5 Z" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          <rect x="0" y="0" width="40" height="44" fill={primaryColor} />

          {cfg.pattern === 'stripes' && (
            <>
              <rect x="9" y="0" width="5" height="44" fill={secondaryColor} opacity="0.88" />
              <rect x="18" y="0" width="4" height="44" fill={secondaryColor} opacity="0.88" />
              <rect x="26" y="0" width="5" height="44" fill={secondaryColor} opacity="0.88" />
            </>
          )}

          {cfg.pattern === 'halves' && (
            <rect x="20" y="0" width="20" height="44" fill={secondaryColor} opacity="0.22" />
          )}

          {cfg.pattern === 'hoops' && (
            <>
              <rect x="0" y="10" width="40" height="6" fill={secondaryColor} opacity="0.25" />
              <rect x="0" y="22" width="40" height="6" fill={secondaryColor} opacity="0.25" />
            </>
          )}

          {cfg.pattern === 'sash' && (
            <polygon points="-4,34 34,-4 44,6 6,44" fill={secondaryColor} opacity="0.88" />
          )}

          {cfg.pattern === 'ring' && (
            <circle
              cx="20"
              cy="21"
              r="11"
              fill="none"
              stroke={secondaryColor}
              strokeWidth="2.5"
              opacity="0.9"
            />
          )}

          {/* Subtle center dark pill behind monogram for crisp legibility */}
          <rect x="7" y="15.5" width="26" height="11" rx="3" fill="#061329" opacity="0.78" />
        </g>

        <path
          d="M20 2.5 L35.5 7.5 V20.5 C35.5 30.5 28.6 38.2 20 41.5 C11.4 38.2 4.5 30.5 4.5 20.5 V7.5 L20 2.5 Z"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="2.2"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-extrabold tracking-tight text-white">
        {code}
      </span>
    </div>
  );
};

interface LeagueBadgeProps {
  leagueId: LeagueId;
  size?: 'sm' | 'md';
}

export const LeagueBadge: React.FC<LeagueBadgeProps> = ({ leagueId, size = 'sm' }) => {
  const dims = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';

  if (leagueId === 'premier-league') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#3D195B] border border-[#00FF85]/30 ${dims}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#00FF85]">
          <path d="M5 17h14v2H5v-2zm1.5-2L4 7l4.5 3L12 5l3.5 5L20 7l-2.5 8h-11z" />
        </svg>
      </span>
    );
  }

  if (leagueId === 'la-liga') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#FF4B44] ${dims}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white">
          <path d="M6 5h4v10h6v4H6V5zm8 0h4v8h-4V5z" />
        </svg>
      </span>
    );
  }

  if (leagueId === 'serie-a') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#087BFF] ${dims}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white">
          <path d="M12 3l8 16h-4l-1.5-3h-5L8 19H4l8-16zm0 6.2L10.3 13h3.4L12 9.2z" />
        </svg>
      </span>
    );
  }

  if (leagueId === 'bundesliga') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#D20515] ${dims}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white">
          <circle cx="15" cy="8" r="2.2" />
          <path d="M7 18l4-5 3 2 4-4v3l-4 4-3-2-2.5 3.5H7z" />
        </svg>
      </span>
    );
  }

  if (leagueId === 'ligue-1') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#091C3E] border border-[#DAE025]/50 ${dims}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#DAE025]">
          <path d="M9 5h5l-2 10h5l-1 4H7l2-14z" />
        </svg>
      </span>
    );
  }

  // UEFA Champions League
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#0B1B38] border border-[#60A5FA]/40 ${dims}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#60A5FA]">
        <circle cx="12" cy="12" r="8" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
        <polygon points="12,6.5 13.7,10.3 17.8,10.7 14.6,13.4 15.6,17.4 12,15.2 8.4,17.4 9.4,13.4 6.2,10.7 10.3,10.3" />
      </svg>
    </span>
  );
};
