import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT_ID, AD_CONFIG } from '../config/ads';

export type AdFormat = 'leaderboard' | 'infeed' | 'mrec';

interface AdSlotProps {
  slotId: string;
  adSlotId?: string;
  format: AdFormat;
  desktopSize: string;
  mobileSize: string;
  className?: string;
}

/**
 * Google AdSense-ready, SofaScore-style safe ad container:
 * - Renders live <ins class="adsbygoogle"> with data-ad-format="auto"
 * - Guarded against double-push in React StrictMode / SPA navigation
 * - Strict reserved dimensions to prevent Cumulative Layout Shift (CLS)
 * - Explicit "Advertisement" label and buffered spacing away from match rows & CTAs
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  adSlotId,
  format,
  desktopSize,
  mobileSize,
  className = '',
}) => {
  const insRef = useRef<HTMLModElement | null>(null);
  const hasLiveSlot = Boolean(adSlotId && adSlotId.trim().length > 0);

  useEffect(() => {
    const el = insRef.current;
    if (!hasLiveSlot || !el || el.dataset.adsbygoogleStatus) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignore AdSense push errors when blocked or before script initialization
    }
  }, [hasLiveSlot, adSlotId]);

  if (!AD_CONFIG.enabled) return null;
  if (!hasLiveSlot && !AD_CONFIG.previewPlaceholders) return null;

  const containerSizeClass =
    format === 'mrec'
      ? 'min-h-[250px] w-full max-w-[336px] mx-auto'
      : format === 'leaderboard'
        ? 'min-h-[100px] sm:min-h-[90px] w-full max-w-[970px] mx-auto'
        : 'min-h-[100px] sm:min-h-[90px] w-full';

  return (
    <aside aria-label="Advertisement" className={`w-full py-1 select-none ${className}`}>
      <div className="mx-auto flex flex-col items-center">
        <span className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A9B8CC]/60">
          Advertisement
        </span>

        <div
          id={slotId}
          className={`flex items-center justify-center overflow-hidden rounded-none sm:rounded-xl bg-[#0B1B38]/85 border-y sm:border border-white/[0.07] ${containerSizeClass}`}
        >
          {hasLiveSlot ? (
            <ins
              ref={insRef}
              className="adsbygoogle block w-full"
              style={{ display: 'block' }}
              data-ad-client={ADSENSE_CLIENT_ID}
              data-ad-slot={adSlotId}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          ) : (
            <div className="px-4 text-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#A9B8CC]/75">
                AdSense Safe Slot
              </div>
              <div className="mt-0.5 text-[11px] text-[#A9B8CC]/55 tabular-nums">
                <span className="sm:hidden">{mobileSize} Mobile</span>
                <span className="hidden sm:inline">{desktopSize} Desktop</span>
                <span className="mx-1.5">•</span>
                <span>{ADSENSE_CLIENT_ID}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
