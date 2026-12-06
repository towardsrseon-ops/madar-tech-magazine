import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AUTHORS } from '../data/newsData';
import { NewsArticle } from '../types/news';
import { MediaImage } from './MediaImage';

interface OpinionsSectionProps {
  articles: NewsArticle[];
  onOpenArticle: (slug: string) => void;
  onViewAll: () => void;
}

export const OpinionsSection: React.FC<OpinionsSectionProps> = ({
  articles,
  onOpenArticle,
  onViewAll,
}) => {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
      <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-4 sm:p-5">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
          <h2 className="font-headline font-bold text-lg sm:text-xl text-[#222222] dark:text-white border-b-2 border-[#C8102E] pb-1 -mb-[13px]">
            مقالات وتحليلات
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C8102E] hover:text-[#A30D26] transition-colors whitespace-nowrap"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {articles.map((article) => {
            const author = AUTHORS[article.authorId];
            return (
              <article
                key={article.id}
                className="border border-[#E5E5E5] dark:border-zinc-800 bg-[#F3F3F3]/60 dark:bg-[#1D222D] rounded-sm p-4 flex flex-col justify-between hover:border-[#C8102E]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.slug)}
                  className="text-right space-y-3 group"
                >
                  <div className="flex items-center gap-3">
                    {author?.avatar ? (
                      <div className="w-16 h-24 rounded-sm bg-[#0E131D] border border-[#E5E5E5] dark:border-zinc-700 overflow-hidden shrink-0 flex items-center justify-center">
                        <MediaImage
                          src={author.avatar}
                          alt={author.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-[#141923] text-white font-headline font-bold text-base flex items-center justify-center shrink-0 border border-[#C8102E]/60">
                        {author?.initials || 'م ت'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#222222] dark:text-white truncate">
                        {author?.name}
                      </p>
                      <p className="text-xs text-[#777777] dark:text-gray-400 line-clamp-1">
                        {author?.role}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-headline font-bold text-base text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#777777] dark:text-gray-400 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </button>

                <div className="pt-3 mt-3 border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between text-[11px] text-[#777777] dark:text-gray-400">
                  <span>{article.publishedAt}</span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.slug)}
                    className="font-semibold text-[#C8102E] hover:underline"
                  >
                    اقرأ التحليل
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
