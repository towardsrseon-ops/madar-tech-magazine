import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AUTHORS } from '../data/newsData';
import { NewsArticle } from '../types/news';
import { MediaImage } from './MediaImage';

interface CategorySectionBlockProps {
  title: string;
  categorySlug: string;
  articles: NewsArticle[];
  onOpenArticle: (slug: string) => void;
  onViewAll: (slug: string) => void;
  columns?: 3 | 4;
}

export const CategorySectionBlock: React.FC<CategorySectionBlockProps> = ({
  title,
  categorySlug,
  articles,
  onOpenArticle,
  onViewAll,
  columns = 3,
}) => {
  if (articles.length === 0) return null;

  const gridCols =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';

  return (
    <section className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-4 sm:p-5">
      {/* Institutional Section Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <h2 className="font-headline font-bold text-lg sm:text-xl text-[#222222] dark:text-white border-b-2 border-[#C8102E] pb-1 -mb-[13px]">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onViewAll(categorySlug)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C8102E] hover:text-[#A30D26] transition-colors whitespace-nowrap"
        >
          <span>عرض الكل</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Article Cards Grid */}
      <div className={`grid ${gridCols} gap-4`}>
        {articles.map((article) => {
          const author = AUTHORS[article.authorId];
          return (
            <article
              key={article.id}
              className="group border border-[#E5E5E5] dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#1D222D] rounded-sm overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article.slug)}
                className="text-right flex-1 flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E131D]">
                  <MediaImage
                    src={article.image}
                    alt={article.title}
                    className={`w-full h-full ${
                      article.isPortrait ? 'object-contain' : 'object-cover'
                    } group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] text-[#777777] dark:text-gray-400">
                      <span className="font-semibold text-[#C8102E]">{article.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{article.publishedAt}</span>
                    </div>
                    <h3 className="font-headline font-bold text-[15px] leading-snug text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#777777] dark:text-gray-400 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  {author && (
                    <div className="pt-2 border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between text-[11px] text-[#777777] dark:text-gray-400">
                      <span>{author.name}</span>
                      <span>{article.readTimeMinutes} د قراءة</span>
                    </div>
                  )}
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
