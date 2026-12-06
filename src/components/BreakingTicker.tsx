import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { BreakingNewsItem } from '../types/news';
import { CATEGORIES } from '../data/newsData';

interface BreakingTickerProps {
  items: BreakingNewsItem[];
  onAddBreaking: (title: string, categoryName: string) => void;
  onDeleteBreaking: (id: string) => void;
  onResetBreaking: () => void;
  onOpenArticle: (slug: string) => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({
  items,
  onAddBreaking,
  onDeleteBreaking,
  onResetBreaking,
  onOpenArticle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(CATEGORIES[0].name);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused]);

  useEffect(() => {
    if (activeIndex >= items.length && items.length > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, items.length]);

  const currentItem = items[activeIndex];

  const handlePrev = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleSubmitNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddBreaking(newTitle.trim(), newCategory);
    setNewTitle('');
    setActiveIndex(0);
  };

  return (
    <>
      <div
        className="max-w-[1360px] mx-auto px-4 sm:px-6 mt-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex items-stretch bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden min-h-[48px]">
          {/* Crimson Breaking News Label */}
          <div className="bg-[#C8102E] text-white px-4 sm:px-5 flex items-center justify-center shrink-0 font-headline font-bold text-sm sm:text-base whitespace-nowrap">
            الأخبار العاجلة
          </div>

          {/* Active Headline */}
          <div className="flex-1 flex items-center px-3 sm:px-5 min-w-0">
            {currentItem ? (
              <div className="flex items-center gap-3 w-full min-w-0">
                <span className="hidden sm:inline text-xs font-semibold text-[#C8102E] shrink-0 whitespace-nowrap">
                  {currentItem.categoryName}
                </span>
                <span className="hidden sm:inline text-[#E5E5E5] dark:text-zinc-700" aria-hidden="true">
                  /
                </span>
                {currentItem.articleSlug ? (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(currentItem.articleSlug!)}
                    className="text-right text-sm sm:text-[15px] font-medium text-[#222222] dark:text-gray-100 hover:text-[#C8102E] dark:hover:text-[#ff6b81] transition-colors truncate w-full"
                    title={currentItem.title}
                  >
                    {currentItem.title}
                  </button>
                ) : (
                  <p
                    className="text-sm sm:text-[15px] font-medium text-[#222222] dark:text-gray-100 truncate w-full"
                    title={currentItem.title}
                  >
                    {currentItem.title}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#777777]">لا توجد أخبار عاجلة حالياً</p>
            )}
          </div>

          {/* Controls & Editor Trigger */}
          <div className="flex items-center border-r border-[#E5E5E5] dark:border-zinc-800 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="h-full px-2.5 text-[#777777] hover:text-[#C8102E] hover:bg-[#F3F3F3] dark:hover:bg-white/5 transition-colors"
              aria-label="الخبر العاجل السابق"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="h-full px-2.5 text-[#777777] hover:text-[#C8102E] hover:bg-[#F3F3F3] dark:hover:bg-white/5 transition-colors border-r border-[#E5E5E5] dark:border-zinc-800"
              aria-label="الخبر العاجل التالي"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="h-full px-3 text-xs font-semibold text-[#222222] dark:text-gray-200 hover:bg-[#C8102E] hover:text-white transition-colors border-r border-[#E5E5E5] dark:border-zinc-800 flex items-center gap-1 whitespace-nowrap"
              title="تحديث شريط الأخبار العاجلة"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden md:inline">تحديث</span>
            </button>
          </div>
        </div>
      </div>

      {/* Breaking News Editorial Drawer Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="breaking-modal-title"
        >
          <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-md max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5] dark:border-zinc-800">
              <h2 id="breaking-modal-title" className="font-headline font-bold text-lg text-[#222222] dark:text-white">
                إدارة شريط الأخبار العاجلة
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 rounded hover:bg-[#F3F3F3] dark:hover:bg-white/10 text-[#777777]"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5 overflow-y-auto">
              <form onSubmit={handleSubmitNew} className="space-y-3 bg-[#F3F3F3] dark:bg-zinc-900/70 p-4 rounded border border-[#E5E5E5] dark:border-zinc-800">
                <label className="block text-sm font-semibold text-[#222222] dark:text-gray-200">
                  إضافة خبر عاجل جديد (يُحفظ محلياً في المتصفح)
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="px-3 py-2 text-sm rounded border border-[#E5E5E5] dark:border-zinc-700 bg-white dark:bg-[#171B24] text-[#222222] dark:text-white shrink-0"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="اكتب نص الخبر العاجل..."
                    className="flex-1 px-3 py-2 text-sm rounded border border-[#E5E5E5] dark:border-zinc-700 bg-white dark:bg-[#171B24] text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-[#C8102E] hover:bg-[#A30D26] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    نشر الخبر
                  </button>
                </div>
              </form>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#222222] dark:text-gray-200">
                    العناوين النشطة حالياً ({items.length})
                  </h3>
                  <button
                    type="button"
                    onClick={onResetBreaking}
                    className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#C8102E] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>استعادة القائمة الافتراضية</span>
                  </button>
                </div>

                <ul className="divide-y divide-[#E5E5E5] dark:divide-zinc-800 border border-[#E5E5E5] dark:border-zinc-800 rounded">
                  {items.map((item) => (
                    <li key={item.id} className="p-3 flex items-start justify-between gap-3 bg-white dark:bg-[#171B24]">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#777777]">
                          <span className="font-semibold text-[#C8102E]">{item.categoryName}</span>
                          <span>·</span>
                          <span>{item.timestamp}</span>
                        </div>
                        <p className="text-sm text-[#222222] dark:text-gray-100 leading-relaxed">
                          {item.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteBreaking(item.id)}
                        className="p-1.5 text-[#777777] hover:text-[#C8102E] transition-colors shrink-0"
                        aria-label="حذف الخبر العاجل"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
