import React, { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { AUTHORS, CATEGORIES } from '../data/newsData';
import { CategorySlug, NewsArticle } from '../types/news';
import { MediaImage } from './MediaImage';
import { MostReadSidebar } from './MostReadSidebar';

interface ArchiveAndCategoryViewProps {
  mode: 'category' | 'all' | 'search';
  categorySlug?: CategorySlug;
  searchQuery?: string;
  articles: NewsArticle[];
  mostReadArticles: NewsArticle[];
  viewCounts: Record<string, number>;
  onOpenArticle: (slug: string) => void;
  onNavigate: (route: string) => void;
  onSearchSubmit: (q: string) => void;
}

export const ArchiveAndCategoryView: React.FC<ArchiveAndCategoryViewProps> = ({
  mode,
  categorySlug,
  searchQuery = '',
  articles,
  mostReadArticles,
  viewCounts,
  onOpenArticle,
  onNavigate,
  onSearchSubmit,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'views'>('latest');
  const [localInput, setLocalInput] = useState(searchQuery);

  const categoryMeta = CATEGORIES.find((c) => c.slug === categorySlug);

  const filteredArticles = useMemo(() => {
    let list = [...articles];

    if (mode === 'category' && categorySlug) {
      list = list.filter((a) => a.category === categorySlug);
    } else if (mode === 'all' && selectedFilter !== 'all') {
      list = list.filter((a) => a.category === selectedFilter);
    } else if (mode === 'search' && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((a) => {
        const authorName = AUTHORS[a.authorId]?.name.toLowerCase() || '';
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.categoryName.toLowerCase().includes(q) ||
          authorName.includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
        );
      });
    }

    if (sortBy === 'views') {
      list.sort((a, b) => (viewCounts[b.slug] ?? b.views) - (viewCounts[a.slug] ?? a.views));
    } else {
      list.sort((a, b) => new Date(b.publishedIso).getTime() - new Date(a.publishedIso).getTime());
    }

    return list;
  }, [articles, categorySlug, mode, searchQuery, selectedFilter, sortBy, viewCounts]);

  const pageTitle =
    mode === 'category' && categoryMeta
      ? categoryMeta.name
      : mode === 'search'
      ? `نتائج البحث: ${searchQuery}`
      : 'جميع الأخبار والتقارير';

  const pageSubtitle =
    mode === 'category' && categoryMeta
      ? categoryMeta.description
      : mode === 'search'
      ? `تم العثور على ${filteredArticles.length} نتيجة مطابقة في أرشيف مدار التقنية.`
      : 'الأرشيف الكامل للأخبار العاجلة، التحقيقات الرقمية، والتحليلات التقنية.';

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Header Banner */}
          <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5E5] dark:border-zinc-800 pb-4">
              <div>
                <h1 className="font-headline font-extrabold text-2xl text-[#222222] dark:text-white">
                  {pageTitle}
                </h1>
                <p className="text-sm text-[#777777] dark:text-gray-400 mt-1">{pageSubtitle}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label className="text-xs text-[#777777] dark:text-gray-400" htmlFor="sort-select">
                  الترتيب:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'latest' | 'views')}
                  className="text-xs font-semibold px-3 py-1.5 rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white"
                >
                  <option value="latest">الأحدث نشراً</option>
                  <option value="views">الأكثر قراءة</option>
                </select>
              </div>
            </div>

            {mode === 'search' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (localInput.trim()) onSearchSubmit(localInput.trim());
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="search"
                  value={localInput}
                  onChange={(e) => setLocalInput(e.target.value)}
                  placeholder="ابحث عن خبر، باحث، ثغرة، أو تقنية..."
                  className="flex-1 px-3.5 py-2 text-sm rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3] dark:bg-zinc-900 text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-sm bg-[#C8102E] hover:bg-[#A30D26] text-white text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Search className="w-4 h-4" />
                  <span>بحث</span>
                </button>
              </form>
            )}

            {mode === 'all' && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1" role="tablist" aria-label="تصفية حسب القسم">
                <button
                  type="button"
                  onClick={() => setSelectedFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
                    selectedFilter === 'all'
                      ? 'bg-[#C8102E] text-white'
                      : 'bg-[#F3F3F3] dark:bg-zinc-800 text-[#222222] dark:text-gray-200 hover:bg-[#E5E5E5]'
                  }`}
                >
                  الكل ({articles.length})
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedFilter(cat.slug)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
                      selectedFilter === cat.slug
                        ? 'bg-[#C8102E] text-white'
                        : 'bg-[#F3F3F3] dark:bg-zinc-800 text-[#222222] dark:text-gray-200 hover:bg-[#E5E5E5]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Articles List */}
          {filteredArticles.length === 0 ? (
            <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-10 text-center space-y-3">
              <p className="font-headline font-bold text-lg text-[#222222] dark:text-white">
                لا توجد مقالات مطابقة لطلبك حالياً
              </p>
              <p className="text-sm text-[#777777] dark:text-gray-400">
                جرب البحث بكلمات مفتاحية أخرى أو استعرض جميع الأخبار من الأرشيف.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/all-news')}
                className="px-4 py-2 rounded-sm bg-[#C8102E] text-white text-xs font-bold hover:bg-[#A30D26]"
              >
                استعراض جميع الأخبار
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredArticles.map((article) => {
                const author = AUTHORS[article.authorId];
                const views = viewCounts[article.slug] ?? article.views;
                return (
                  <article
                    key={article.id}
                    className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden hover:border-[#C8102E]/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.slug)}
                      className="w-full text-right grid grid-cols-1 sm:grid-cols-12 group"
                    >
                      <div className="sm:col-span-4 aspect-[16/10] sm:aspect-auto sm:h-full overflow-hidden bg-[#0E131D]">
                        <MediaImage
                          src={article.image}
                          alt={article.title}
                          className={`w-full h-full ${
                            article.isPortrait ? 'object-contain max-h-[260px] mx-auto' : 'object-cover'
                          } group-hover:scale-[1.03] transition-transform duration-300`}
                        />
                      </div>
                      <div className="sm:col-span-8 p-4 sm:p-5 flex flex-col justify-between space-y-2.5">
                        <div className="space-y-2">
                          <div className="flex items-center flex-wrap gap-2 text-xs text-[#777777] dark:text-gray-400">
                            <span className="font-bold text-[#C8102E]">{article.categoryName}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedAt}</span>
                          </div>
                          <h2 className="font-headline font-bold text-base sm:text-lg text-[#222222] dark:text-white group-hover:text-[#C8102E] transition-colors leading-snug">
                            {article.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-[#777777] dark:text-gray-400 line-clamp-2 leading-relaxed">
                            {article.summary}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between text-xs text-[#777777] dark:text-gray-400">
                          <span>{author?.name}</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Eye className="w-3.5 h-3.5" />
                            {views.toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4">
          <MostReadSidebar
            articles={mostReadArticles}
            onOpenArticle={onOpenArticle}
            onSearchTag={onSearchSubmit}
            viewCounts={viewCounts}
          />
        </aside>
      </div>
    </div>
  );
};
