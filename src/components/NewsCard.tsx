import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NewsArticle } from '../types/football';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'hero' | 'compact' | 'grid';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'grid' }) => {
  if (variant === 'compact') {
    return (
      <Link
        to={`/news?article=${article.id}`}
        className="group flex w-full items-center gap-3.5 px-4 py-3 border-b border-white/[0.06] last:border-b-0 bg-[#102344] hover:bg-[#152D57] transition-colors"
      >
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-16 w-24 shrink-0 rounded-lg object-cover"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#087BFF]">
            {article.category}
          </span>
          <h4 className="mt-0.5 line-clamp-2 text-xs sm:text-sm font-bold text-white group-hover:text-[#60A5FA] transition-colors">
            {article.title}
          </h4>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-[#A9B8CC]">
            <Clock className="h-3 w-3" />
            <span>{article.publishedAgo}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'hero') {
    return (
      <Link
        to={`/news?article=${article.id}`}
        className="group relative flex w-full flex-col sm:flex-row overflow-hidden rounded-none sm:rounded-xl bg-[#102344] border-y sm:border border-white/[0.08] hover:border-[#087BFF]/50 transition-colors"
      >
        <div className="sm:w-2/5 relative overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="h-44 sm:h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#FF9D00]">
              <span>{article.category}</span>
              <span className="text-[#A9B8CC]">•</span>
              <span className="text-[#A9B8CC] font-medium normal-case">{article.publishedAgo}</span>
            </div>
            <h3 className="mt-1.5 font-[var(--font-display)] text-base sm:text-lg font-extrabold text-white group-hover:text-[#60A5FA] transition-colors">
              {article.title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-[#A9B8CC]">
              {article.excerpt}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#087BFF]">
            <span>{article.readTime}</span>
            <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Read Story <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/news?article=${article.id}`}
      className="group flex w-full flex-col overflow-hidden rounded-none sm:rounded-xl bg-[#102344] border-y sm:border border-white/[0.08] hover:border-[#087BFF]/50 transition-colors"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-md bg-[#061329]/85 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF9D00]">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-[var(--font-display)] text-base font-extrabold text-white group-hover:text-[#60A5FA] transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-[#A9B8CC]">{article.excerpt}</p>
        </div>
        <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs text-[#A9B8CC]">
          <span>{article.publishedAgo}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#087BFF]">
            Read <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
