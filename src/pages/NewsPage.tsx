import React, { useEffect, useState } from 'react';
import { Clock, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { NEWS_ARTICLES } from '../data/footballData';
import { AD_SLOTS } from '../config/ads';
import { AdSlot } from '../components/AdSlot';
import { NewsCard } from '../components/NewsCard';
import { WhatsAppCommunitySection } from '../components/WhatsAppBanners';
import { WhatsAppButton } from '../components/WhatsAppCTA';
import { NewsArticle } from '../types/football';

const CATEGORIES = ['All', 'Premier League', 'La Liga', 'Champions League'];

export const NewsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const articleParam = searchParams.get('article');

  useEffect(() => {
    if (articleParam) {
      const found = NEWS_ARTICLES.find((a) => a.id === articleParam);
      if (found) setActiveArticle(found);
    } else {
      setActiveArticle(null);
    }
  }, [articleParam]);

  const filteredArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  const closeReader = () => {
    setActiveArticle(null);
    setSearchParams({});
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-0 pt-4 sm:pt-0">
        <div>
          <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-white">
            Latest Football News
          </h1>
          <p className="mt-1 text-sm text-[#A9B8CC]">
            Match reports, tactical breakdowns, and breaking football headlines.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#087BFF] text-white'
                  : 'bg-[#102344] text-[#A9B8CC] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Reader Drawer/Modal */}
      {activeArticle && (
        <article className="relative w-full overflow-hidden rounded-none sm:rounded-2xl bg-[#0B1B38] border-y sm:border border-[#087BFF]/40 shadow-2xl">
          <button
            type="button"
            onClick={closeReader}
            aria-label="Close article"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#061329]/85 text-white border border-white/15 hover:bg-[#102344] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]">
            <img
              src={activeArticle.imageUrl}
              alt={activeArticle.title}
              className="h-60 lg:h-full w-full object-cover"
            />
            <div className="p-5 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FF9D00]">
                <span>{activeArticle.category}</span>
                <span className="text-[#A9B8CC]">•</span>
                <span className="inline-flex items-center gap-1 text-[#A9B8CC] font-medium">
                  <Clock className="h-3.5 w-3.5" />
                  {activeArticle.publishedAgo}
                </span>
                <span className="text-[#A9B8CC]">•</span>
                <span className="text-[#A9B8CC] font-medium">By {activeArticle.author}</span>
              </div>
              <h2 className="font-[var(--font-display)] text-xl sm:text-2xl font-extrabold text-white">
                {activeArticle.title}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-[#A9B8CC] leading-relaxed">
                {activeArticle.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#A9B8CC]">
                  Want breaking stories straight to your phone?
                </span>
                <WhatsAppButton size="sm" />
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 sm:gap-4">
        {filteredArticles.map((article) => (
          <NewsCard key={article.id} article={article} variant="grid" />
        ))}
      </div>

      <AdSlot
        slotId={AD_SLOTS.newsInFeed.id}
        adSlotId={AD_SLOTS.newsInFeed.adSlotId}
        format="infeed"
        desktopSize={AD_SLOTS.newsInFeed.desktopSize}
        mobileSize={AD_SLOTS.newsInFeed.mobileSize}
      />

      <WhatsAppCommunitySection />
    </div>
  );
};
