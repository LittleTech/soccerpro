import React from 'react';
import { BellRing, CheckCircle2, Lock } from 'lucide-react';
import { WhatsAppButton, WhatsAppIcon } from './WhatsAppCTA';

export const WhatsAppInlineBanner: React.FC<{
  title?: string;
  subtitle?: string;
}> = ({
  title = 'Get Today’s Prediction Tips Exclusively on WhatsApp',
  subtitle = 'We never post our picks publicly on the site. Join our WhatsApp channel for daily match predictions, pre-kickoff insights, and live score alerts.',
}) => (
  <section
    aria-label="WhatsApp Prediction Tips Banner"
    className="w-full rounded-none sm:rounded-2xl bg-gradient-to-r from-[#0B1B38] via-[#0E2448] to-[#0B1B38] border-y sm:border border-[#00C853]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] px-4 py-5 sm:p-6"
  >
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00C853]/15 text-[#00C853] border border-[#00C853]/35">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF9D00]">
            <span>WhatsApp Exclusive Tips</span>
          </div>
          <h3 className="mt-0.5 font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
            {title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#A9B8CC] max-w-2xl">{subtitle}</p>
        </div>
      </div>
      <div className="shrink-0">
        <WhatsAppButton label="Join Our WhatsApp" size="md" fullWidth className="md:w-auto" />
      </div>
    </div>
  </section>
);

export const WhatsAppSidebarCards: React.FC = () => (
  <div className="space-y-4">
    {/* Follow Us for Updates & Prediction Tips */}
    <div className="w-full rounded-none sm:rounded-2xl bg-[#102344] border-y sm:border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00C853]">
        <BellRing className="h-4 w-4" />
        <span>WhatsApp Exclusive</span>
      </div>
      <h3 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-white">
        Follow Us for Updates &amp; Tips
      </h3>
      <p className="mt-1.5 text-sm text-[#A9B8CC] leading-relaxed">
        Our daily match prediction tips, winning picks, and live matchday alerts are shared exclusively on our WhatsApp channel!
      </p>
      <div className="mt-4">
        <WhatsAppButton fullWidth size="md" />
      </div>
    </div>

    {/* Stay Updated With SoccerPro trophy card */}
    <div className="relative w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-5 min-h-[168px] flex flex-col justify-between">
      <img
        src="/images/trophy-promo.jpg"
        alt="Championship football trophy under stadium lights"
        className="absolute inset-0 h-full w-full object-cover object-right opacity-60"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061329] via-[#061329]/80 to-transparent" />
      <div className="relative z-10 max-w-[240px]">
        <span className="inline-flex rounded bg-[#FF9D00]/20 border border-[#FF9D00]/40 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FF9D00]">
          Tips on WhatsApp
        </span>
        <h3 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-white leading-snug">
          Stay Updated With <span className="text-[#FF9D00]">SoccerPro</span>
        </h3>
        <p className="mt-1 text-xs text-[#A9B8CC]">
          Daily prediction tips &amp; live score updates — only on WhatsApp.
        </p>
      </div>
      <div className="relative z-10 mt-4">
        <WhatsAppButton size="sm" fullWidth />
      </div>
    </div>
  </div>
);

export const WhatsAppCommunitySection: React.FC = () => (
  <section
    aria-label="Dedicated WhatsApp Community Section"
    className="w-full overflow-hidden rounded-none sm:rounded-2xl bg-gradient-to-br from-[#0B1B38] via-[#0F254A] to-[#061329] border-y sm:border border-[#00C853]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] px-4 py-6 sm:p-8"
  >
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00C853]">
          <WhatsAppIcon className="h-4 w-4" />
          <span>SoccerPro WhatsApp Channel</span>
        </div>
        <h2 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white leading-tight">
          Prediction Tips Drop Only on{' '}
          <span className="text-[#00C853]">WhatsApp</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#A9B8CC] leading-relaxed">
          We keep our daily prediction tips private to our WhatsApp community. Join now to receive match picks before kickoff alongside live score flashes and lineup news.
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-white/90">
          {[
            'Daily match prediction tips sent directly to WhatsApp',
            'Pre-kickoff picks across Europe’s top leagues',
            'Instant goal flashes & confirmed lineups',
            'Never posted publicly on the website',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00C853]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="shrink-0 lg:w-72">
        <WhatsAppButton label="Join Our WhatsApp" size="lg" fullWidth />
      </div>
    </div>
  </section>
);
