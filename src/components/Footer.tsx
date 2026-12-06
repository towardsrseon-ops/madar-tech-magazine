import React, { useState } from 'react';
import { Code2, Linkedin, Rss, Send, Share2, Shield, UserCheck, X, Youtube } from 'lucide-react';
import { CATEGORIES } from '../data/newsData';
import { SocialAccount } from '../types/news';
import { PortalBrandLogo } from './PortalBrandLogo';

interface FooterProps {
  onNavigate: (route: string) => void;
  accounts: SocialAccount[];
}

function getFooterAccountIcon(id: string) {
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

function getSafeUrl(url: string): string {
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

export const Footer: React.FC<FooterProps> = ({ onNavigate, accounts }) => {
  const [rssOpen, setRssOpen] = useState(false);

  return (
    <footer className="mt-10 bg-[#141923] text-gray-300 border-t-4 border-[#C8102E]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand & Mission */}
        <div className="lg:col-span-4 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="focus:outline-none"
          >
            <PortalBrandLogo variant="footer" />
          </button>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            مؤسسة إعلامية رقمية عربية متخصصة في صحافة الأمن السيبراني، الذكاء الاصطناعي، التحقيقات الرقمية، والبنية التحتية للتكنولوجيا والشبكات.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {accounts.map((acc) => {
              const Icon = getFooterAccountIcon(acc.id);
              return (
                <a
                  key={acc.id}
                  href={getSafeUrl(acc.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${acc.platform} (${acc.handle})`}
                  title={`${acc.platform} · ${acc.handle}`}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => setRssOpen(true)}
              aria-label="خلاصات RSS"
              title="خلاصات RSS"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
            >
              <Rss className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Links */}
        <div className="lg:col-span-5">
          <h3 className="font-headline font-bold text-white text-base mb-4">أقسام مدار التقنية</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <button
                  type="button"
                  onClick={() => onNavigate(`/category/${cat.slug}`)}
                  className="hover:text-white hover:underline transition-colors text-right"
                >
                  {cat.name}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/all-news')}
                className="hover:text-white hover:underline transition-colors text-right font-semibold text-[#ff6b81]"
              >
                جميع الأخبار والأرشيف
              </button>
            </li>
          </ul>
        </div>

        {/* Institutional Links */}
        <div className="lg:col-span-3">
          <h3 className="font-headline font-bold text-white text-base mb-4">روابط المؤسسة</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/profile')}
                className="hover:text-white hover:underline transition-colors inline-flex items-center gap-1.5 text-white font-semibold"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#C8102E]" />
                <span>ملف الباحث والحسابات الرسمية</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="hover:text-white hover:underline transition-colors"
              >
                من نحن ومنهجية التحرير
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/privacy')}
                className="hover:text-white hover:underline transition-colors"
              >
                سياسة الخصوصية وحماية البيانات
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="hover:text-white hover:underline transition-colors"
              >
                اتصل بنا وغرفة الأخبار
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/architecture')}
                className="hover:text-white hover:underline transition-colors"
              >
                البنية التقنية وخطة التطوير (CMS)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setRssOpen(true)}
                className="hover:text-white hover:underline transition-colors inline-flex items-center gap-1.5"
              >
                <Rss className="w-3.5 h-3.5 text-[#C8102E]" />
                <span>خدمة RSS الإخبارية</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#0D1118] border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>جميع الحقوق محفوظة © 2026 مجلة مدار التقنية للصحافة التقنية والأمن السيبراني</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="hover:text-white transition-colors"
            >
              سياسة الخصوصية
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="hover:text-white transition-colors"
            >
              اتصل بنا
            </button>
          </div>
        </div>
      </div>

      {/* RSS Channels Modal (Inspired by Shafaq RSS Modal) */}
      {rssOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rss-modal-title"
        >
          <div className="bg-white dark:bg-[#171B24] text-[#222222] dark:text-white rounded-md max-w-md w-full border border-[#E5E5E5] dark:border-zinc-800 overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E5E5] dark:border-zinc-800">
              <h4 id="rss-modal-title" className="font-headline font-bold text-base flex items-center gap-2">
                <Rss className="w-4 h-4 text-[#C8102E]" />
                <span>قنوات المتابعة والأقسام</span>
              </h4>
              <button
                type="button"
                onClick={() => setRssOpen(false)}
                className="p-1 text-[#777777] hover:text-[#222222] dark:hover:text-white"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <p className="text-xs text-[#777777] dark:text-gray-400 leading-relaxed">
                يمكنك تصفح أي قسم مباشرة أو ربط واجهة برمجية مستقبلية لتوليد خلاصات RSS/Atom تلقائياً لكل مسار:
              </p>
              <ul className="divide-y divide-[#E5E5E5] dark:divide-zinc-800 border border-[#E5E5E5] dark:border-zinc-800 rounded">
                {CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.slug} className="px-3 py-2 flex items-center justify-between">
                    <span>{cat.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setRssOpen(false);
                        onNavigate(`/category/${cat.slug}`);
                      }}
                      className="text-xs font-semibold text-[#C8102E] hover:underline"
                    >
                      فتح القسم
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
