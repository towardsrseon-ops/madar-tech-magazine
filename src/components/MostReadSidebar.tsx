import React from 'react';
import { Eye, Hash } from 'lucide-react';
import { NewsArticle } from '../types/news';

interface MostReadSidebarProps {
  articles: NewsArticle[];
  onOpenArticle: (slug: string) => void;
  onSearchTag: (tag: string) => void;
  viewCounts: Record<string, number>;
}

export const MostReadSidebar: React.FC<MostReadSidebarProps> = ({
  articles,
  onOpenArticle,
  onSearchTag,
  viewCounts,
}) => {
  const popularTags = [
    'Hack The Box',
    'Cyber_313',
    'أحمد مثنى حسن',
    'الذكاء الاصطناعي',
    'ثغرات أمنية',
    'BGP',
    'التحقيقات الرقمية',
    'RISC-V',
    'FIDO2',
  ];

  return (
    <div className="space-y-5 lg:sticky lg:top-[132px]">
      {/* Most Read Ranked List */}
      <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden">
        <div className="px-4 py-3.5 bg-[#FAFAFA] dark:bg-[#1D222D] border-b border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between">
          <h2 className="font-headline font-bold text-base text-[#222222] dark:text-white border-b-2 border-[#C8102E] pb-0.5">
            الأكثر قراءة
          </h2>
          <span className="text-[11px] text-[#777777] dark:text-gray-400">ترتيب التفاعل</span>
        </div>

        <ol className="divide-y divide-[#E5E5E5] dark:divide-zinc-800">
          {articles.map((article, index) => {
            const views = viewCounts[article.slug] ?? article.views;
            return (
              <li key={article.id} className="p-3.5 hover:bg-[#F3F3F3]/70 dark:hover:bg-white/5 transition-colors">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.slug)}
                  className="flex items-start gap-3 w-full text-right group"
                >
                  <span className="font-mono-tabular text-lg font-bold text-[#C8102E] leading-none pt-0.5 shrink-0 w-7">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h3 className="text-[13.5px] font-semibold text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] text-[#777777] dark:text-gray-400">
                      <span>{article.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Eye className="w-3 h-3" />
                        {views.toLocaleString('en-US')}
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Trending Tech Topics */}
      <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden">
        <div className="px-4 py-3 bg-[#FAFAFA] dark:bg-[#1D222D] border-b border-[#E5E5E5] dark:border-zinc-800">
          <h2 className="font-headline font-bold text-sm text-[#222222] dark:text-white flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-[#C8102E]" />
            <span>ملفات وتقنيات متداولة</span>
          </h2>
        </div>
        <div className="p-4 flex flex-wrap gap-2">
          {popularTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSearchTag(tag)}
              className="text-xs px-2.5 py-1.5 bg-[#F3F3F3] dark:bg-zinc-800/80 hover:bg-[#C8102E] hover:text-white text-[#222222] dark:text-gray-200 rounded-sm transition-colors border border-[#E5E5E5] dark:border-zinc-700"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
