import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { NewsArticle } from '../types/news';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  featuredArticles: NewsArticle[];
  latestArticles: NewsArticle[];
  onOpenArticle: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredArticles,
  latestArticles,
  onOpenArticle,
  onNavigate,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (featuredArticles.length <= 1 || paused) return;
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % featuredArticles.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [featuredArticles.length, paused]);

  const activeLead = featuredArticles[slideIndex] || featuredArticles[0];
  const firstLatest = latestArticles[0];
  const remainingLatest = latestArticles.slice(1, 10);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 8-Column Lead Story Carousel (Shafaq Layout Pattern) */}
        <div
          className="lg:col-span-8 bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden flex flex-col justify-between min-w-0"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {activeLead && (
            <>
              {activeLead.isPortrait ? (
                /* Full Uncropped Portrait Editorial Split for Mobile & Laptop */
                <div className="relative bg-[#0E131D] text-white grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[380px] lg:min-h-[440px]">
                  <div className="md:col-span-5 bg-[#090D15] flex items-center justify-center p-3 sm:p-4 relative">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(activeLead.slug)}
                      className="block w-full focus:outline-none group"
                    >
                      <MediaImage
                        src={activeLead.image}
                        alt={activeLead.title}
                        className="w-full h-auto max-h-[360px] md:max-h-[410px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/category/${activeLead.category}`)}
                      className="absolute top-3 right-3 bg-[#C8102E] hover:bg-[#A30D26] text-white text-xs font-bold px-3 py-1.5 rounded-sm transition-colors"
                    >
                      {activeLead.categoryName}
                    </button>
                  </div>

                  <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-gray-300">
                        <Clock className="w-3.5 h-3.5 text-[#C8102E]" />
                        <span>{activeLead.publishedAt}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIndex(
                              (prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length
                            )
                          }
                          className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                          aria-label="الخبر الرئيسي السابق"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSlideIndex((prev) => (prev + 1) % featuredArticles.length)}
                          className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                          aria-label="الخبر الرئيسي التالي"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h1 className="font-headline text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug text-white">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(activeLead.slug)}
                          className="text-right hover:text-gray-200 transition-colors focus:outline-none"
                        >
                          {activeLead.title}
                        </button>
                      </h1>
                      <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
                        {activeLead.summary}
                      </p>
                    </div>

                    {activeLead.certificate && (
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                        <div className="bg-white/5 rounded-sm p-2">
                          <p className="text-[10px] text-gray-400">الترتيب</p>
                          <p className="font-mono-tabular text-sm font-bold text-[#9FEF00]">
                            {activeLead.certificate.ranking}
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-sm p-2">
                          <p className="text-[10px] text-gray-400">التحديات</p>
                          <p className="font-mono-tabular text-sm font-bold text-white">
                            {activeLead.certificate.solvedChallenges}
                          </p>
                        </div>
                        <div className="bg-white/5 rounded-sm p-2">
                          <p className="text-[10px] text-gray-400">النقاط</p>
                          <p className="font-mono-tabular text-sm font-bold text-white">
                            {activeLead.certificate.totalPoints}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Standard 16:9 Editorial Lead Presentation */
                <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] w-full overflow-hidden group">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(activeLead.slug)}
                    className="block w-full h-full text-right focus:outline-none"
                  >
                    <MediaImage
                      src={activeLead.image}
                      alt={activeLead.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/category/${activeLead.category}`)}
                    className="absolute top-4 right-4 bg-[#C8102E] hover:bg-[#A30D26] text-white text-xs font-bold px-3 py-1.5 rounded-sm transition-colors"
                  >
                    {activeLead.categoryName}
                  </button>

                  <div className="absolute top-4 left-4 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length
                        )
                      }
                      className="w-8 h-8 rounded-sm bg-black/60 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                      aria-label="الخبر الرئيسي السابق"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((prev) => (prev + 1) % featuredArticles.length)}
                      className="w-8 h-8 rounded-sm bg-black/60 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                      aria-label="الخبر الرئيسي التالي"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 text-white">
                    <div className="flex items-center gap-2 text-xs text-gray-300 mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#C8102E]" />
                      <span>{activeLead.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>قراءة {activeLead.readTimeMinutes} دقائق</span>
                    </div>
                    <h1 className="font-headline text-xl sm:text-2xl lg:text-[26px] font-bold leading-snug mb-2.5 text-white">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(activeLead.slug)}
                        className="text-right hover:text-gray-200 transition-colors focus:outline-none"
                      >
                        {activeLead.title}
                      </button>
                    </h1>
                    <p className="hidden sm:block text-sm text-gray-200 line-clamp-2 max-w-3xl leading-relaxed">
                      {activeLead.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Control Bar: Read Full Article + Slide Indicators */}
              <div className="px-4 sm:px-6 py-3.5 bg-white dark:bg-[#171B24] border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenArticle(activeLead.slug)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#C8102E] hover:text-[#A30D26] transition-colors whitespace-nowrap"
                >
                  <span>اقرأ التقرير كاملاً</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2" role="tablist" aria-label="الأخبار الرئيسية">
                  {featuredArticles.map((art, idx) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`عرض الخبر الرئيسي ${idx + 1}`}
                      aria-selected={idx === slideIndex}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIndex
                          ? 'w-8 bg-[#C8102E]'
                          : 'w-4 bg-[#E5E5E5] dark:bg-zinc-700 hover:bg-[#777777]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* 4-Column Latest News Feed (Shafaq Layout Pattern) */}
        <aside className="lg:col-span-4 bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm flex flex-col lg:h-[520px] min-w-0">
          <div className="px-4 py-3.5 border-b border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between shrink-0 bg-[#FAFAFA] dark:bg-[#1D222D]">
            <h2 className="font-headline font-bold text-base text-[#222222] dark:text-white flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-[#C8102E]" aria-hidden="true" />
              <span>آخر الأخبار</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/all-news')}
              className="text-xs font-semibold text-[#C8102E] hover:text-[#A30D26] transition-colors"
            >
              عرض الكل
            </button>
          </div>

          <div className="flex-1 overflow-y-auto news-feed-scroll divide-y divide-[#E5E5E5] dark:divide-zinc-800">
            {/* Highlighted First Latest Item */}
            {firstLatest && (
              <div className="p-3.5">
                <button
                  type="button"
                  onClick={() => onOpenArticle(firstLatest.slug)}
                  className="group block w-full text-right space-y-2.5"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0E131D]">
                    <MediaImage
                      src={firstLatest.image}
                      alt={firstLatest.title}
                      className={`w-full h-full ${
                        firstLatest.isPortrait ? 'object-contain' : 'object-cover'
                      } group-hover:scale-[1.03] transition-transform duration-300`}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#777777] dark:text-gray-400">
                      <span className="font-semibold text-[#C8102E]">{firstLatest.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{firstLatest.publishedAt.split('·')[1]?.trim() || firstLatest.publishedAt}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors leading-snug line-clamp-2">
                      {firstLatest.title}
                    </h3>
                  </div>
                </button>
              </div>
            )}

            {/* Compact Chronological Feed Rows */}
            {remainingLatest.map((item) => (
              <div key={item.id} className="p-3">
                <button
                  type="button"
                  onClick={() => onOpenArticle(item.slug)}
                  className="group flex items-start gap-3 w-full text-right"
                >
                  <div className="w-24 h-16 shrink-0 overflow-hidden rounded-sm bg-[#0E131D]">
                    <MediaImage
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full ${
                        item.isPortrait ? 'object-contain' : 'object-cover'
                      } group-hover:scale-105 transition-transform duration-300`}
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="text-[13px] font-semibold text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#777777] dark:text-gray-400">
                      <span className="text-[#C8102E] font-medium">{item.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.publishedAt}</span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};
