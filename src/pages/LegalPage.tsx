import React from 'react';
import {
  FileText,
  Globe,
  Info,
  Mail,
  ShieldCheck,
  Trophy,
  Zap,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_META } from '../config/site';
import { LEAGUES } from '../data/footballData';
import { LeagueBadge } from '../components/icons/FootballCrests';
import { WhatsAppButton } from '../components/WhatsAppCTA';

const LegalShell: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, icon, children }) => (
  <div className="space-y-6">
    {/* Header Banner */}
    <section className="w-full rounded-none sm:rounded-2xl bg-gradient-to-r from-[#0B1B38] via-[#102344] to-[#0B1B38] border-y sm:border border-white/[0.09] px-4 py-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#087BFF]/15 text-[#087BFF] border border-[#087BFF]/30">
            {icon}
          </div>
          <div>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white">
              {title}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#A9B8CC]">{subtitle}</p>
          </div>
        </div>

        <nav aria-label="Legal and Info Pages" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { to: '/about', label: 'About' },
            { to: '/privacy', label: 'Privacy Policy' },
            { to: '/terms', label: 'Terms of Use' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors ${
                  isActive
                    ? 'bg-[#087BFF] border-[#087BFF] text-white'
                    : 'bg-[#061329] border-white/10 text-[#A9B8CC] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </section>

    {/* 2-Column Content + Sidebar */}
    <div className="grid grid-cols-1 lg:grid-cols-[1.75fr_1fr] gap-6 items-start">
      <article className="w-full rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-white/[0.08] p-5 sm:p-8 space-y-6">
        {children}
      </article>

      <aside className="space-y-4">
        <div className="w-full rounded-none sm:rounded-2xl bg-[#102344] border-y sm:border border-white/[0.08] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087BFF]">
            <Mail className="h-4 w-4" />
            <span>Contact SoccerPro</span>
          </div>
          <p className="text-xs sm:text-sm text-[#A9B8CC] leading-relaxed">
            Questions about site coverage, data corrections, advertising, or privacy requests? Reach our team anytime:
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block text-sm font-bold text-white hover:text-[#60A5FA] break-all"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="w-full rounded-none sm:rounded-2xl bg-[#102344] border-y sm:border border-[#00C853]/30 p-5 space-y-3">
          <h2 className="font-[var(--font-display)] text-base font-extrabold text-white">
            Join Our WhatsApp Community
          </h2>
          <p className="text-xs sm:text-sm text-[#A9B8CC] leading-relaxed">
            Get instant live score alerts, confirmed starting XIs, and daily prediction tips delivered directly on WhatsApp.
          </p>
          <WhatsAppButton fullWidth size="sm" />
        </div>
      </aside>
    </div>
  </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <section className="space-y-2.5 pt-4 first:pt-0 border-t first:border-t-0 border-white/[0.06]">
    <h2 className="font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white">
      {title}
    </h2>
    <div className="space-y-2.5 text-sm text-[#A9B8CC] leading-relaxed">{children}</div>
  </section>
);

export const AboutPage: React.FC = () => (
  <LegalShell
    title={`About ${SITE_META.brandName}`}
    subtitle="Live Football Scores, Fixtures, Standings & Matchday Coverage"
    icon={<Info className="h-5 w-5" />}
  >
    <Section title="Who We Are">
      <p>
        <strong className="text-white">SoccerPro</strong> is an independent digital football platform built for supporters who want fast, uncluttered access to live scores, fixture schedules, match statistics, league standings, and breaking football headlines across desktop and mobile devices.
      </p>
      <p>
        Designed with a mobile-first architecture and a dark stadium-inspired interface, SoccerPro keeps essential matchday data readable at a glance—from live kickoff minutes and goalscorers to head-to-head histories and full league tables.
      </p>
    </Section>

    <Section title="What SoccerPro Offers">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {[
          {
            icon: Zap,
            heading: 'Live Match Centre',
            text: 'Real-time scoreboards, match timelines, possession and shot statistics, lineups, and H2H comparisons.',
          },
          {
            icon: Trophy,
            heading: 'League Tables & Scorers',
            text: 'Full competition tables with qualification zones, goal difference, and golden boot leaderboards.',
          },
          {
            icon: Globe,
            heading: 'Football News & Recaps',
            text: 'Concise match reports, tactical stories, and tournament updates across major competitions.',
          },
          {
            icon: ShieldCheck,
            heading: 'WhatsApp Community',
            text: 'Our dedicated WhatsApp channel delivers instant goal flashes, confirmed starting XIs, and exclusive daily prediction tips.',
          },
        ].map(({ icon: CardIcon, heading, text }) => (
          <div
            key={heading}
            className="rounded-xl bg-[#102344] border border-white/[0.07] p-4 space-y-1.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <CardIcon className="h-4 w-4 text-[#087BFF]" />
              <span>{heading}</span>
            </div>
            <p className="text-xs text-[#A9B8CC] leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Competitions Covered">
      <p>
        We track Europe&apos;s leading domestic leagues and knockout competitions throughout the season:
      </p>
      <div className="flex flex-wrap gap-2 pt-1">
        {LEAGUES.map((league) => (
          <Link
            key={league.id}
            to={`/standings?league=${league.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#102344] border border-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#087BFF]/50"
          >
            <LeagueBadge leagueId={league.id} size="sm" />
            <span>{league.shortName}</span>
          </Link>
        ))}
      </div>
    </Section>

    <Section title="Editorial Independence & Affiliation Disclaimer">
      <p>
        SoccerPro is an independent sports media and live-score publication. All league names, club names, player names, and competition titles are referenced strictly for informational and sports-reporting purposes. SoccerPro is not affiliated with, endorsed by, or sponsored by FIFA, UEFA, the Premier League, La Liga, Serie A, Bundesliga, Ligue 1, or any individual football club.
      </p>
    </Section>
  </LegalShell>
);

export const PrivacyPolicyPage: React.FC = () => (
  <LegalShell
    title="Privacy Policy"
    subtitle={`Effective Date: ${SITE_META.legalUpdatedDate} • ${SITE_META.brandName}`}
    icon={<ShieldCheck className="h-5 w-5" />}
  >
    <Section title="1. Overview">
      <p>
        This Privacy Policy explains how <strong className="text-white">SoccerPro</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, and safeguards information when you visit our website. By accessing or using SoccerPro, you acknowledge the practices described in this policy.
      </p>
    </Section>

    <Section title="2. Information We Collect">
      <p>
        SoccerPro does not require user accounts, passwords, or payment details to browse live scores, fixtures, standings, or news. When you access the site, standard technical information may be processed automatically:
      </p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong className="text-white">Log &amp; Device Data:</strong> Browser type, operating system, screen resolution, referring page URL, approximate region/IP address (for server security and diagnostics), and timestamps.
        </li>
        <li>
          <strong className="text-white">Communications:</strong> If you contact us directly via email at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#60A5FA] underline">
            {CONTACT_EMAIL}
          </a>
          , we retain your message and email address solely to respond to your inquiry.
        </li>
      </ul>
    </Section>

    <Section title="3. Cookies, Google AdSense &amp; Third-Party Advertising">
      <p>
        We partner with <strong className="text-white">Google AdSense</strong> to display advertisements on SoccerPro so the platform remains free for supporters.
      </p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Third-party vendors, including Google, use cookies (such as the DoubleClick/advertising cookie) to serve ads based on a user&apos;s prior visits to SoccerPro and other websites across the Internet.
        </li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to visitors based on their browsing activity on this site and/or other sites.
        </li>
        <li>
          You may opt out of personalized advertising at any time by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#60A5FA] underline"
          >
            Google Ads Settings
          </a>{' '}
          or by visiting{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#60A5FA] underline"
          >
            www.aboutads.info/choices
          </a>
          .
        </li>
      </ul>
    </Section>

    <Section title="4. How We Use Information">
      <ul className="list-disc pl-5 space-y-1.5">
        <li>Deliver and optimize live football scores, fixture schedules, standings, and news pages across mobile and desktop viewports.</li>
        <li>Monitor site uptime, prevent automated abuse, and maintain hosting security.</li>
        <li>Support non-intrusive advertising placements via Google AdSense in compliance with Better Ads Standards.</li>
        <li>Respond to user support, correction, or privacy requests.</li>
      </ul>
    </Section>

    <Section title="5. WhatsApp &amp; External Third-Party Links">
      <p>
        SoccerPro includes links to our official WhatsApp community channel (for matchday alerts and prediction tips) as well as external references. Once you leave SoccerPro by clicking an external link, any data you share on WhatsApp or third-party platforms is governed exclusively by those providers&apos; privacy policies and terms.
      </p>
    </Section>

    <Section title="6. Data Retention &amp; Security">
      <p>
        We apply industry-standard HTTPS transport security and server-level protections on our hosting environment. Because SoccerPro does not collect user registration profiles, minimal technical log data is retained only as long as required for security, troubleshooting, and legal compliance.
      </p>
    </Section>

    <Section title="7. Children’s Privacy">
      <p>
        SoccerPro is a general sports information platform and is not directed to children under the age of 13 (or the minimum legal age in your jurisdiction). We do not knowingly collect personal information from children.
      </p>
    </Section>

    <Section title="8. Your Privacy Rights (GDPR &amp; CCPA)">
      <p>
        Depending on your jurisdiction (including the EEA, UK, or California), you may have the right to request access to, correction of, or deletion of personal data you have provided to us (such as support emails), as well as the right to opt out of personalized advertising cookies. To exercise any privacy right, email us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#60A5FA] underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </Section>

    <Section title="9. Updates to This Policy">
      <p>
        We may update this Privacy Policy periodically to reflect changes in our services, advertising partners, or legal obligations. Updates take effect immediately upon posting on this page with a revised Effective Date.
      </p>
    </Section>
  </LegalShell>
);

export const TermsPage: React.FC = () => (
  <LegalShell
    title="Terms of Use"
    subtitle={`Effective Date: ${SITE_META.legalUpdatedDate} • ${SITE_META.brandName}`}
    icon={<FileText className="h-5 w-5" />}
  >
    <Section title="1. Acceptance of Terms">
      <p>
        By accessing or using <strong className="text-white">SoccerPro</strong>, you agree to be bound by these Terms of Use and our{' '}
        <Link to="/privacy" className="text-[#60A5FA] underline">
          Privacy Policy
        </Link>
        . If you do not agree with these terms, please discontinue use of the website.
      </p>
    </Section>

    <Section title="2. Informational &amp; Entertainment Purpose Only">
      <p>
        All football scores, match minutes, statistics, fixtures, league standings, news articles, and any match insights or prediction tips shared through our official WhatsApp community are provided strictly for <strong className="text-white">informational and entertainment purposes only</strong>.
      </p>
      <p>
        SoccerPro does not accept wagers, facilitate gambling transactions, or guarantee the outcome of any sporting event. Nothing published on SoccerPro or shared in our WhatsApp channel constitutes financial, legal, or wagering advice. Visitors are solely responsible for complying with local laws in their jurisdiction.
      </p>
    </Section>

    <Section title="3. Accuracy &amp; Availability of Sports Data">
      <p>
        While we aim to present accurate, timely football scores, lineups, fixtures, and league standings, match schedules and official statistics may be delayed, postponed, or revised by governing bodies and broadcasters. SoccerPro does not guarantee uninterrupted availability or real-time synchronization with live stadium broadcasts.
      </p>
    </Section>

    <Section title="4. Acceptable Use">
      <p>When using SoccerPro, you agree not to:</p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>Use automated scrapers, bots, or excessive request tools that degrade server performance or copy site content at scale.</li>
        <li>Attempt to bypass security controls, probe hosting infrastructure, or interfere with advertising scripts.</li>
        <li>Reproduce, frame, or redistribute SoccerPro&apos;s interface or branding without prior written permission.</li>
      </ul>
    </Section>

    <Section title="5. Intellectual Property">
      <p>
        The SoccerPro name, logo, layout, source code, and original editorial content are protected by applicable intellectual property laws. All third-party club names, competition names, and trademarks mentioned on the site remain the property of their respective owners and are used solely for descriptive sports reporting.
      </p>
    </Section>

    <Section title="6. Third-Party Advertising &amp; External Links">
      <p>
        SoccerPro displays advertisements served by Google AdSense and links to external platforms including WhatsApp. We do not endorse and are not responsible for the content, privacy practices, products, or availability of third-party websites or advertisers.
      </p>
    </Section>

    <Section title="7. Disclaimer of Warranties &amp; Limitation of Liability">
      <p>
        SoccerPro is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether express or implied. To the fullest extent permitted by applicable law, SoccerPro and its operators shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of, or inability to use, the website or any linked community channel.
      </p>
    </Section>

    <Section title="8. Changes &amp; Contact">
      <p>
        We reserve the right to modify these Terms of Use at any time. Continued use of SoccerPro following posted updates constitutes acceptance of the revised terms. For questions regarding these Terms, contact{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#60A5FA] underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </Section>
  </LegalShell>
);
