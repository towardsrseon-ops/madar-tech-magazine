import React, { useState } from 'react';
import {
  Code2,
  Globe,
  Linkedin,
  Menu,
  Moon,
  Search,
  Send,
  Share2,
  Shield,
  Sun,
  UserCheck,
  X,
  Youtube,
} from 'lucide-react';
import { CATEGORIES } from '../data/newsData';
import { SocialAccount } from '../types/news';
import { PortalBrandLogo } from './PortalBrandLogo';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  searchQuery: string;
  onSearchSubmit: (query: string) => void;
  fontScale: number;
  onFontScaleChange: (scale: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
  accounts: SocialAccount[];
}

function getAccountIcon(id: string) {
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

function getSafeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore malformed URL
  }
  return '#';
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  searchQuery,
  onSearchSubmit,
  fontScale,
  onFontScaleChange,
  isDark,
  onToggleDark,
  accounts,
}) => {
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = localQuery.trim();
    if (!trimmed) return;
    onSearchSubmit(trimmed);
    setDesktopSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (route: string) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const navItems: { label: string; route: string }[] = [
    { label: 'الرئيسية', route: '/' },
    ...CATEGORIES.map((c) => ({ label: c.name, route: `/category/${c.slug}` })),
    { label: 'جميع الأخبار', route: '/all-news' },
  ];

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top Utility Bar (Shafaq-inspired dark institutional bar) */}
      <div className="bg-[#141923] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded shrink-0"
            aria-label="العودة إلى الصفحة الرئيسية لمدار التقنية"
          >
            <PortalBrandLogo variant="header" />
          </button>

          {/* Desktop Controls & Socials */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Expandable Search */}
            <div className="flex items-center">
              {desktopSearchOpen ? (
                <form
                  onSubmit={handleSearchFormSubmit}
                  className="flex items-center bg-white text-[#222222] rounded overflow-hidden border border-white/20"
                >
                  <input
                    type="search"
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                    placeholder="ابحث في الأخبار والتحقيقات..."
                    className="px-3 py-1.5 text-sm w-56 outline-none bg-transparent text-[#222222]"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 bg-[#C8102E] text-white hover:bg-[#A30D26] transition-colors"
                    aria-label="تنفيذ البحث"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDesktopSearchOpen(false)}
                    className="px-2 py-1.5 text-[#777777] hover:text-[#222222]"
                    aria-label="إغلاق شريط البحث"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setDesktopSearchOpen(true)}
                  className="p-2 rounded hover:bg-white/10 transition-colors flex items-center gap-1.5 text-sm text-gray-200 whitespace-nowrap shrink-0"
                  aria-label="فتح البحث"
                >
                  <Search className="w-4 h-4" />
                  <span>بحث</span>
                </button>
              )}
            </div>

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {/* Font Size Tools */}
            <div
              className="flex items-center gap-1 text-xs font-medium"
              role="group"
              aria-label="التحكم بحجم خط القراءة"
            >
              <button
                type="button"
                onClick={() => onFontScaleChange(Math.max(0.9, Number((fontScale - 0.1).toFixed(2))))}
                className={`w-8 h-8 rounded transition-colors flex items-center justify-center ${
                  fontScale < 1 ? 'bg-[#C8102E] text-white' : 'hover:bg-white/10 text-gray-200'
                }`}
                title="تصغير الخط"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange(1)}
                className={`w-8 h-8 rounded transition-colors flex items-center justify-center ${
                  fontScale === 1 ? 'bg-white/15 text-white' : 'hover:bg-white/10 text-gray-200'
                }`}
                title="الحجم الافتراضي"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange(Math.min(1.25, Number((fontScale + 0.1).toFixed(2))))}
                className={`w-8 h-8 rounded transition-colors flex items-center justify-center ${
                  fontScale > 1 ? 'bg-[#C8102E] text-white' : 'hover:bg-white/10 text-gray-200'
                }`}
                title="تكبير الخط"
              >
                A+
              </button>
            </div>

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleDark}
              className="p-2 rounded hover:bg-white/10 transition-colors text-gray-200 flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0"
              aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الداكن'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'نهاري' : 'داكن'}</span>
            </button>

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {/* Language Selector (Arabic) */}
            <div className="flex items-center gap-1.5 text-xs text-gray-200 whitespace-nowrap shrink-0">
              <Globe className="w-4 h-4 text-[#C8102E]" />
              <span>العربية</span>
            </div>

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {/* Profile & Accounts Quick Button */}
            <button
              type="button"
              onClick={() => handleNavClick('/profile')}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === '/profile'
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white/10 hover:bg-[#C8102E] text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>ملفي وحساباتي</span>
            </button>

            {/* Social Media Links */}
            <div className="flex items-center gap-1.5">
              {accounts.map((acc) => {
                const Icon = getAccountIcon(acc.id);
                return (
                  <a
                    key={acc.id}
                    href={getSafeExternalUrl(acc.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${acc.platform} (${acc.handle})`}
                    title={`${acc.platform} · ${acc.handle}`}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C8102E] transition-colors flex items-center justify-center text-white"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile Action Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleNavClick('/profile')}
              className={`px-2.5 h-9 rounded-sm text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap ${
                currentRoute === '/profile'
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white/10 hover:bg-[#C8102E] text-white'
              }`}
              aria-label="ملف الباحث والحسابات"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>حساباتي</span>
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              className="w-10 h-10 rounded hover:bg-white/10 flex items-center justify-center"
              aria-label="تبديل المظهر"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-10 h-10 rounded hover:bg-white/10 flex items-center justify-center"
              aria-label="القائمة الرئيسية"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Horizontal Section Navigation */}
      <nav
        aria-label="أقسام المجلة"
        className="hidden lg:block bg-white dark:bg-[#171B24] border-b border-[#E5E5E5] dark:border-zinc-800"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <ul className="flex items-center gap-6 overflow-x-auto no-scrollbar text-[15px] font-medium text-[#222222] dark:text-gray-200">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`py-3.5 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                      isActive
                        ? 'border-[#C8102E] text-[#C8102E] font-bold'
                        : 'border-transparent hover:text-[#C8102E] hover:border-[#C8102E]/40'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#141923] text-white border-t border-white/10 px-4 py-4 space-y-4">
          <form onSubmit={handleSearchFormSubmit} className="flex items-center bg-white rounded overflow-hidden">
            <input
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="ابحث في مدار التقنية..."
              className="w-full px-3 py-2.5 text-sm text-[#222222] outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#C8102E] text-white"
              aria-label="بحث"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center justify-between py-2 border-b border-white/10 text-xs">
            <span className="text-gray-300">حجم الخط:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onFontScaleChange(Math.max(0.9, Number((fontScale - 0.1).toFixed(2))))}
                className="px-3 py-1 rounded bg-white/10"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange(1)}
                className="px-3 py-1 rounded bg-white/10"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => onFontScaleChange(Math.min(1.25, Number((fontScale + 0.1).toFixed(2))))}
                className="px-3 py-1 rounded bg-white/10"
              >
                A+
              </button>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`w-full text-right px-3 py-2.5 rounded transition-colors ${
                      isActive
                        ? 'bg-[#C8102E] text-white font-semibold'
                        : 'bg-white/5 text-gray-200 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li className="col-span-2">
              <button
                type="button"
                onClick={() => handleNavClick('/profile')}
                className={`w-full text-right px-3 py-2.5 rounded transition-colors flex items-center justify-between ${
                  currentRoute === '/profile'
                    ? 'bg-[#C8102E] text-white font-semibold'
                    : 'bg-white/10 text-white hover:bg-[#C8102E]'
                }`}
              >
                <span>ملف الباحث (الصورة الكاملة والحسابات)</span>
                <UserCheck className="w-4 h-4" />
              </button>
            </li>
          </ul>

          <div className="pt-2 border-t border-white/10">
            <p className="text-xs text-gray-400 mb-2">الحسابات الرسمية:</p>
            <div className="flex flex-wrap items-center gap-2">
              {accounts.map((acc) => {
                const Icon = getAccountIcon(acc.id);
                return (
                  <a
                    key={acc.id}
                    href={getSafeExternalUrl(acc.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-[#C8102E] text-xs text-white transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{acc.platform}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
