import React, { useState } from 'react';
import {
  Award,
  Code2,
  Edit3,
  ExternalLink,
  Linkedin,
  Maximize2,
  RotateCcw,
  Send,
  Share2,
  Shield,
  X,
  Youtube,
} from 'lucide-react';
import { AUTHORS } from '../data/newsData';
import { SocialAccount } from '../types/news';
import { MediaImage } from './MediaImage';

interface AuthorAccountsSpotlightProps {
  accounts: SocialAccount[];
  onSaveAccounts: (updated: SocialAccount[]) => void;
  onResetAccounts: () => void;
  onOpenArticle: (slug: string) => void;
}

function getPlatformIcon(id: string) {
  switch (id) {
    case 'htb':
      return Shield;
    case 'github':
      return Code2;
    case 'linkedin':
      return Linkedin;
    case 'telegram':
      return Send;
    case 'youtube':
      return Youtube;
    default:
      return Share2;
  }
}

function getSafeAccountUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return '#';
}

export const AuthorAccountsSpotlight: React.FC<AuthorAccountsSpotlightProps> = ({
  accounts,
  onSaveAccounts,
  onResetAccounts,
  onOpenArticle,
}) => {
  const author = AUTHORS.ahmed;
  const [editOpen, setEditOpen] = useState(false);
  const [photoZoomOpen, setPhotoZoomOpen] = useState(false);
  const [draftAccounts, setDraftAccounts] = useState<SocialAccount[]>(accounts);

  const openEditor = () => {
    setDraftAccounts(accounts);
    setEditOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAccounts(draftAccounts);
    setEditOpen(false);
  };

  return (
    <section
      id="accounts-profile"
      aria-label="الملف الشخصي والحسابات الرسمية"
      className="max-w-[1360px] mx-auto px-4 sm:px-6"
    >
      <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden">
        {/* Section Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#FAFAFA] dark:bg-[#1D222D] border-b border-[#E5E5E5] dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline font-bold text-base sm:text-lg text-[#222222] dark:text-white border-b-2 border-[#C8102E] pb-1 -mb-[14px]">
            ملف الباحث والحسابات الرسمية
          </h2>
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-white dark:bg-[#141923] text-[#222222] dark:text-gray-200 hover:border-[#C8102E] hover:text-[#C8102E] transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>تعديل روابط حساباتي</span>
          </button>
        </div>

        {/* Mobile-first & Laptop Split Layout — Full Uncropped Portrait */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Full Uncropped Portrait Container */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[300px] lg:max-w-full bg-[#0E131D] border border-[#E5E5E5] dark:border-zinc-800 rounded-sm overflow-hidden">
              <MediaImage
                src={author.avatar || '/assets/aistudio/image_c7f90a37.png'}
                alt={author.name}
                className="w-full h-auto max-h-[460px] object-contain mx-auto block"
              />
              <button
                type="button"
                onClick={() => setPhotoZoomOpen(true)}
                className="absolute bottom-2.5 left-2.5 px-2.5 py-1.5 rounded-sm bg-black/75 hover:bg-[#C8102E] text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                aria-label="عرض الصورة بالحجم الكامل"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>تكبير الصورة</span>
              </button>
            </div>
          </div>

          {/* Bio, Achievement & Accounts Grid */}
          <div className="lg:col-span-8 space-y-5 min-w-0">
            <div className="space-y-2 border-b border-[#E5E5E5] dark:border-zinc-800 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8102E] font-bold">
                <Award className="w-4 h-4 shrink-0" />
                <span>فريق Cyber_313 · الترتيب 36 عالمياً في Cyber Apocalypse CTF 2026</span>
              </div>
              <h3 className="font-headline font-extrabold text-xl sm:text-2xl text-[#222222] dark:text-white">
                {author.name}
              </h3>
              <p className="text-sm font-medium text-[#555555] dark:text-gray-300">{author.role}</p>
              <p className="text-sm text-[#777777] dark:text-gray-400 leading-relaxed">
                {author.bio}
              </p>
            </div>

            {/* Accounts Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-headline font-bold text-sm sm:text-base text-[#222222] dark:text-white">
                  الحسابات والمنصات الرسمية
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenArticle('cyber-313-hack-the-box-cyber-apocalypse-2026')}
                  className="text-xs font-bold text-[#C8102E] hover:underline"
                >
                  عرض تقرير وشهادة CTF 2026
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {accounts.map((acc) => {
                  const Icon = getPlatformIcon(acc.id);
                  return (
                    <a
                      key={acc.id}
                      href={getSafeAccountUrl(acc.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 p-3 rounded-sm border border-[#E5E5E5] dark:border-zinc-800 bg-[#F3F3F3]/70 dark:bg-[#1D222D] hover:border-[#C8102E] transition-colors min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-sm bg-[#141923] group-hover:bg-[#C8102E] text-white flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#222222] dark:text-white truncate">
                            {acc.platform}
                          </p>
                          <p
                            dir="ltr"
                            className="text-[11px] font-mono-tabular text-[#777777] dark:text-gray-400 truncate text-right"
                          >
                            {acc.handle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#C8102E] shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Uncropped Portrait Lightbox */}
      {photoZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="الصورة الكاملة للباحث أحمد مثنى حسن"
          onClick={() => setPhotoZoomOpen(false)}
        >
          <div
            className="relative max-w-xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoZoomOpen(false)}
              className="self-end mb-2 p-2 rounded-full bg-white/10 hover:bg-[#C8102E] text-white transition-colors"
              aria-label="إغلاق الصورة"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={author.avatar || '/assets/aistudio/image_c7f90a37.png'}
              alt={author.name}
              className="max-h-[82vh] w-auto object-contain rounded-sm border border-white/15"
            />
          </div>
        </div>
      )}

      {/* Accounts Editor Modal */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="accounts-edit-title"
        >
          <div className="bg-white dark:bg-[#171B24] border border-[#E5E5E5] dark:border-zinc-800 rounded-md max-w-xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5] dark:border-zinc-800">
              <h3 id="accounts-edit-title" className="font-headline font-bold text-base text-[#222222] dark:text-white">
                تحديث روابط الحسابات الرسمية
              </h3>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="p-1.5 rounded hover:bg-[#F3F3F3] dark:hover:bg-white/10 text-[#777777]"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 overflow-y-auto">
              <p className="text-xs text-[#777777] dark:text-gray-400">
                أدخل أسماء المستخدمين والروابط المباشرة لحساباتك؛ يتم حفظ التعديلات مباشرة في المتصفح وتنعكس على الصفحة الرئيسية والشريط العلوي والتذييل.
              </p>

              <div className="space-y-3">
                {draftAccounts.map((acc, index) => (
                  <div
                    key={acc.id}
                    className="p-3 rounded-sm bg-[#F3F3F3] dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 space-y-2"
                  >
                    <p className="text-xs font-bold text-[#C8102E]">{acc.platform}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={acc.handle}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftAccounts((prev) =>
                            prev.map((item, i) => (i === index ? { ...item, handle: val } : item))
                          );
                        }}
                        placeholder="اسم الحساب / المعرّف"
                        dir="ltr"
                        className="px-3 py-2 text-xs rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-white dark:bg-[#171B24] text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                      />
                      <input
                        type="url"
                        value={acc.url}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftAccounts((prev) =>
                            prev.map((item, i) => (i === index ? { ...item, url: val } : item))
                          );
                        }}
                        placeholder="https://..."
                        dir="ltr"
                        className="px-3 py-2 text-xs rounded-sm border border-[#E5E5E5] dark:border-zinc-700 bg-white dark:bg-[#171B24] text-[#222222] dark:text-white outline-none focus:border-[#C8102E]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E5E5] dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    onResetAccounts();
                    setEditOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#C8102E]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>استعادة الافتراضي</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditOpen(false)}
                    className="px-4 py-2 text-xs font-semibold rounded-sm border border-[#E5E5E5] dark:border-zinc-700"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold rounded-sm bg-[#C8102E] hover:bg-[#A30D26] text-white"
                  >
                    حفظ التغييرات
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
