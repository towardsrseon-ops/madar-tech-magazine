import React, { useState } from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  Clock,
  Copy,
  Download,
  Eye,
  FileText,
  Home,
  Share2,
  X,
} from 'lucide-react';
import { AUTHORS } from '../data/newsData';
import { NewsArticle } from '../types/news';
import { MediaImage } from './MediaImage';
import { MostReadSidebar } from './MostReadSidebar';

interface ArticlePageProps {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
  mostReadArticles: NewsArticle[];
  viewCounts: Record<string, number>;
  onNavigate: (route: string) => void;
  onOpenArticle: (slug: string) => void;
  onSearchTag: (tag: string) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({
  article,
  relatedArticles,
  mostReadArticles,
  viewCounts,
  onNavigate,
  onOpenArticle,
  onSearchTag,
}) => {
  const [copied, setCopied] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const author = AUTHORS[article.authorId];
  const currentViews = viewCounts[article.slug] ?? article.views;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-5">
      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="flex items-center flex-wrap gap-2 text-xs text-[#777777] dark:text-gray-400 mb-4">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1 hover:text-[#C8102E] transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>الرئيسية</span>
        </button>
        <ChevronLeft className="w-3.5 h-3.5" />
        <button
          type="button"
          onClick={() => onNavigate(`/category/${article.category}`)}
          className="hover:text-[#C8102E] transition-colors font-semibold text-[#C8102E]"
        >
          {article.categoryName}
        </button>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="truncate max-w-xs sm:max-w-md text-[#222222] dark:text-gray-200">
          {article.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main 8-Column Article Container */}
        <article className="lg:col-span-8 bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm p-5 sm:p-8 space-y-6">
          {/* Category Kicker & Title */}
          <header className="space-y-4 border-b border-[#E5E5E5] dark:border-zinc-800 pb-6">
            <div className="flex items-center flex-wrap gap-2 text-xs text-[#777777] dark:text-gray-400">
              <button
                type="button"
                onClick={() => onNavigate(`/category/${article.category}`)}
                className="font-bold text-[#C8102E] hover:underline"
              >
                {article.categoryName}
              </button>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                قراءة {article.readTimeMinutes} دقائق
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Eye className="w-3.5 h-3.5" />
                {currentViews.toLocaleString('en-US')} مشاهدة
              </span>
            </div>

            <h1 className="font-headline text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight text-[#222222] dark:text-white">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#555555] dark:text-gray-300 leading-relaxed font-medium">
              {article.summary}
            </p>

            {/* Author & Timestamps + Share Toolbar */}
            <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {author?.avatar ? (
                  <MediaImage
                    src={author.avatar}
                    alt={author.name}
                    className="w-12 h-12 rounded-full object-cover object-top border border-[#E5E5E5] dark:border-zinc-700"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#141923] text-white font-headline font-bold flex items-center justify-center border border-[#C8102E]">
                    {author?.initials || 'م ت'}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#222222] dark:text-white">
                    {author?.name || 'هيئة التحرير'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777] dark:text-gray-400">
                    <span>نُشر: {article.publishedAt}</span>
                    {article.updatedAt && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>آخر تحديث: {article.updatedAt}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-[#777777] dark:text-gray-400 inline-flex items-center gap-1 ml-1">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>مشاركة:</span>
                </span>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-sm bg-[#F3F3F3] dark:bg-zinc-800 hover:bg-[#C8102E] hover:text-white transition-colors"
                >
                  X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-sm bg-[#F3F3F3] dark:bg-zinc-800 hover:bg-[#C8102E] hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-sm bg-[#F3F3F3] dark:bg-zinc-800 hover:bg-[#C8102E] hover:text-white transition-colors"
                >
                  Telegram
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-sm bg-[#F3F3F3] dark:bg-zinc-800 hover:bg-[#C8102E] hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
                </button>
              </div>
            </div>
          </header>

          {/* Hero Figure */}
          <figure className="space-y-2">
            {article.isPortrait ? (
              <div className="w-full overflow-hidden rounded-sm bg-[#0E131D] border border-[#E5E5E5] dark:border-zinc-800 p-3 sm:p-5 flex justify-center">
                <MediaImage
                  src={article.image}
                  alt={article.title}
                  className="max-h-[580px] w-auto max-w-full object-contain rounded-sm"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800">
                <MediaImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <figcaption className="text-xs text-[#777777] dark:text-gray-400">
              {article.imageCaption}
            </figcaption>
          </figure>

          {/* Verified HTB Certificate Panel (When present) */}
          {article.certificate && (
            <section
              aria-label="بيانات الشهادة الرسمية"
              className="bg-[#141923] text-white rounded-sm p-5 sm:p-6 border border-zinc-800 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#C8102E] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#9FEF00] font-mono-tabular font-semibold">
                      {article.certificate.subtitle} · شهادة مشاركة وإنجاز رسمية
                    </p>
                    <h2 className="font-headline font-bold text-base sm:text-lg text-white">
                      {article.certificate.competition}
                    </h2>
                  </div>
                </div>
                <span className="font-mono-tabular text-xs text-gray-300 bg-white/5 px-3 py-1.5 rounded-sm border border-white/10 self-start sm:self-auto">
                  {article.certificate.ctfDate}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white/5 border border-white/10 rounded-sm p-3">
                  <p className="text-[11px] text-gray-400 mb-1">الترتيب العالمي</p>
                  <p className="font-mono-tabular text-lg font-bold text-[#9FEF00]">
                    {article.certificate.ranking} / {article.certificate.totalTeams}
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-sm p-3">
                  <p className="text-[11px] text-gray-400 mb-1">التحديات المحلولة</p>
                  <p className="font-mono-tabular text-lg font-bold text-white">
                    {article.certificate.solvedChallenges}
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-sm p-3">
                  <p className="text-[11px] text-gray-400 mb-1">مجموع النقاط</p>
                  <p className="font-mono-tabular text-lg font-bold text-white">
                    {article.certificate.totalPoints}
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-sm p-3">
                  <p className="text-[11px] text-gray-400 mb-1">الفريق والمشارك</p>
                  <p className="font-mono-tabular text-sm font-bold text-white truncate">
                    {article.certificate.teamName}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-gray-400 truncate">
                    {article.certificate.username}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setPdfModalOpen(true)}
                  className="px-4 py-2 rounded-sm bg-[#C8102E] hover:bg-[#A30D26] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>معاينة الشهادة الرسمية (PDF)</span>
                </button>
                <a
                  href={article.certificate.pdfUrl}
                  download="HackTheBox-CyberApocalypse-2026-Cyber_313.pdf"
                  className="px-4 py-2 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>تحميل نسخة الشهادة</span>
                </a>
              </div>
            </section>
          )}

          {/* Article Body Content */}
          <div className="article-prose max-w-3xl text-[#222222] dark:text-gray-200">
            {article.sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-headline text-[#222222] dark:text-white border-b border-[#E5E5E5] dark:border-zinc-800 pb-2">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {section.quote && (
                  <blockquote className="my-6 py-5 px-4 border-y border-[#E5E5E5] dark:border-zinc-700 bg-[#F3F3F3]/60 dark:bg-zinc-900/50 text-center">
                    <p className="font-headline text-lg sm:text-xl font-bold text-[#C8102E] dark:text-[#ff6b81] !mb-0 leading-relaxed">
                      «{section.quote}»
                    </p>
                  </blockquote>
                )}
                {section.technicalNote && (
                  <div className="my-5 p-4 rounded-sm bg-[#F3F3F3] dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#C8102E]">{section.technicalNote.label}</span>
                    <span className="text-xs font-mono-tabular text-[#222222] dark:text-gray-200">
                      {section.technicalNote.value}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-5 border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center flex-wrap gap-2">
            <span className="text-xs font-bold text-[#777777] dark:text-gray-400 ml-1">الوسوم:</span>
            {article.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSearchTag(tag)}
                className="text-xs px-2.5 py-1 bg-[#F3F3F3] dark:bg-zinc-800 hover:bg-[#C8102E] hover:text-white text-[#222222] dark:text-gray-200 rounded-sm transition-colors border border-[#E5E5E5] dark:border-zinc-700"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="pt-6 border-t border-[#E5E5E5] dark:border-zinc-800 space-y-4">
              <h2 className="font-headline font-bold text-lg text-[#222222] dark:text-white border-b-2 border-[#C8102E] inline-block pb-1">
                مقالات ذات صلة
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedArticles.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onOpenArticle(rel.slug)}
                    className="group text-right border border-[#E5E5E5] dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#1D222D] rounded-sm overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E131D]">
                      <MediaImage
                        src={rel.image}
                        alt={rel.title}
                        className={`w-full h-full ${
                          rel.isPortrait ? 'object-contain' : 'object-cover'
                        } group-hover:scale-105 transition-transform duration-300`}
                      />
                    </div>
                    <div className="p-3 space-y-1.5">
                      <span className="text-[11px] font-semibold text-[#C8102E]">{rel.categoryName}</span>
                      <h3 className="font-headline font-bold text-sm text-[#222222] dark:text-gray-100 group-hover:text-[#C8102E] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* 4-Column Sidebar with Most Read */}
        <aside className="lg:col-span-4">
          <MostReadSidebar
            articles={mostReadArticles}
            onOpenArticle={onOpenArticle}
            onSearchTag={onSearchTag}
            viewCounts={viewCounts}
          />
        </aside>
      </div>

      {/* Inline PDF Certificate Viewer Modal */}
      {pdfModalOpen && article.certificate && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="معاينة شهادة Hack The Box Cyber Apocalypse CTF 2026"
        >
          <div className="bg-[#141923] text-white border border-zinc-700 rounded-md max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#9FEF00]" />
                <span className="font-headline font-bold text-sm">
                  شهادة مشاركة فريق Cyber_313 — أحمد مثنى حسن
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPdfModalOpen(false)}
                className="p-1.5 rounded hover:bg-white/10 text-gray-300"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-zinc-900">
              <iframe
                src={article.certificate.pdfUrl}
                title="شهادة Hack The Box Cyber Apocalypse CTF 2026"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
