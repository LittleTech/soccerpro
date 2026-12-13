import React from 'react';
import { BellRing, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { WhatsAppButton, WhatsAppIcon } from '../components/WhatsAppCTA';

export const CommunityPage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Dedicated Conversion Hero */}
      <section className="relative w-full overflow-hidden rounded-none sm:rounded-2xl bg-gradient-to-br from-[#00A844] via-[#00943B] to-[#061329] border-y sm:border border-[#00C853]/40 p-5 sm:p-10">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white border border-white/20">
            <WhatsAppIcon className="h-8 w-8" />
          </div>
          <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Prediction Tips &amp; Live Alerts — Only on WhatsApp
          </h1>
          <p className="text-sm sm:text-lg text-white/90 leading-relaxed">
            We don&apos;t publish our prediction tips on the website. Join our official WhatsApp community to get daily match picks before kickoff, confirmed lineups, and live score updates.
          </p>
          <div className="pt-2">
            <WhatsAppButton
              label="Join Now on WhatsApp"
              size="lg"
              className="!bg-white !text-[#061329] hover:!bg-white/90 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-0 sm:gap-4">
        {[
          {
            icon: Lock,
            title: 'Exclusive to WhatsApp',
            desc: 'All daily prediction tips and pre-match picks are shared privately inside our WhatsApp channel—never posted publicly on the site.',
          },
          {
            icon: Sparkles,
            title: 'Daily Matchday Picks',
            desc: 'Curated pre-kickoff prediction tips covering Europe’s top domestic leagues and Champions League nights.',
          },
          {
            icon: BellRing,
            title: 'Lineups & Live Alerts',
            desc: 'Receive confirmed starting XIs before kickoff plus instant goal flashes straight to your phone.',
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="w-full rounded-none sm:rounded-2xl bg-[#102344] border-y sm:border border-white/[0.08] p-5 space-y-2.5"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00C853]/15 text-[#00C853]">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="font-[var(--font-display)] text-lg font-extrabold text-white">
              {title}
            </h2>
            <p className="text-sm text-[#A9B8CC] leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* What's Inside */}
      <section className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] p-5 sm:p-8">
        <h2 className="font-[var(--font-display)] text-xl font-extrabold text-white">
          What You Receive Inside WhatsApp
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/90">
          {[
            'Daily prediction tips across Premier League, La Liga, Serie A & UCL',
            'Pre-kickoff picks delivered directly to your WhatsApp',
            'Early team news, suspension updates & confirmed starting XIs',
            'Instant goal alerts & post-match summaries',
          ].map((bullet) => (
            <div key={bullet} className="flex items-start gap-2.5 rounded-xl bg-[#102344] p-3.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00C853] mt-0.5" />
              <span>{bullet}</span>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <WhatsAppButton size="lg" />
        </div>
      </section>
    </div>
  );
};
