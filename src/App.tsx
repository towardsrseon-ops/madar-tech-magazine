import { useEffect, useMemo, useState } from 'react';
import { ArchiveAndCategoryView } from './components/ArchiveAndCategoryView';
import { ArticlePage } from './components/ArticlePage';
import { AuthorAccountsSpotlight } from './components/AuthorAccountsSpotlight';
import { BreakingTicker } from './components/BreakingTicker';
import { CategorySectionBlock } from './components/CategorySectionBlock';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstitutionalPages } from './components/InstitutionalPages';
import { MostReadSidebar } from './components/MostReadSidebar';
import { MultimediaSection } from './components/MultimediaSection';
import { OpinionsSection } from './components/OpinionsSection';
import {
  ARTICLES,
  AUTHORS,
  CATEGORIES,
  DEFAULT_SOCIAL_ACCOUNTS,
  INITIAL_BREAKING_NEWS,
  MULTIMEDIA_ITEMS,
} from './data/newsData';
import { BreakingNewsItem, CategorySlug, SocialAccount } from './types/news';
import { updateDocumentSeo } from './utils/seo';

function parseHashRoute(): { route: string; query: string } {
  const rawHash = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, searchPart] = rawHash.split('?');
  const params = new URLSearchParams(searchPart || '');
  return {
    route: pathPart || '/',
    query: params.get('q') || '',
  };
}

export function App() {
  const [routeState, setRouteState] = useState<{ route: string; query: string }>(() =>
    parseHashRoute()
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('madar-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('madar-font-scale'));
      return saved >= 0.9 && saved <= 1.25 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [breakingItems, setBreakingItems] = useState<BreakingNewsItem[]>(() => {
    try {
      const saved = localStorage.getItem('madar-breaking-news');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BREAKING_NEWS;
  });
  const [viewCounts, setViewCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('madar-view-counts');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });
  const [accounts, setAccounts] = useState<SocialAccount[]>(() => {
    try {
      const saved = localStorage.getItem('madar-social-accounts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_SOCIAL_ACCOUNTS;
  });

  // Sync hash changes (browser back/forward)
  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('madar-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Sync reading font scale CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--article-font-scale', String(fontScale));
    try {
      localStorage.setItem('madar-font-scale', String(fontScale));
    } catch {
      // ignore
    }
  }, [fontScale]);

  // Persist breaking news updates
  useEffect(() => {
    try {
      localStorage.setItem('madar-breaking-news', JSON.stringify(breakingItems));
    } catch {
      // ignore
    }
  }, [breakingItems]);

  const navigate = (route: string, query?: string) => {
    const targetHash = query ? `#${route}?q=${encodeURIComponent(query)}` : `#${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRouteState({ route, query: query || '' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openArticle = (slug: string) => {
    setViewCounts((prev) => {
      const baseViews = ARTICLES.find((a) => a.slug === slug)?.views ?? 0;
      const nextCount = (prev[slug] ?? baseViews) + 1;
      const updated = { ...prev, [slug]: nextCount };
      try {
        localStorage.setItem('madar-view-counts', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
    navigate(`/article/${slug}`);
  };

  const handleSearch = (query: string) => {
    navigate('/search', query);
  };

  const handleAddBreaking = (title: string, categoryName: string) => {
    const newItem: BreakingNewsItem = {
      id: `brk-${Date.now()}`,
      title,
      categoryName,
      timestamp: 'الآن',
    };
    setBreakingItems((prev) => [newItem, ...prev]);
  };

  const handleDeleteBreaking = (id: string) => {
    setBreakingItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetBreaking = () => {
    setBreakingItems(INITIAL_BREAKING_NEWS);
  };

  const handleSaveAccounts = (updated: SocialAccount[]) => {
    setAccounts(updated);
    try {
      localStorage.setItem('madar-social-accounts', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetAccounts = () => {
    setAccounts(DEFAULT_SOCIAL_ACCOUNTS);
    try {
      localStorage.removeItem('madar-social-accounts');
    } catch {
      // ignore
    }
  };

  // Derived collections
  const featuredArticles = useMemo(
    () => ARTICLES.filter((a) => a.isFeatured),
    []
  );

  const latestArticles = useMemo(
    () =>
      [...ARTICLES].sort(
        (a, b) => new Date(b.publishedIso).getTime() - new Date(a.publishedIso).getTime()
      ),
    []
  );

  const mostReadArticles = useMemo(
    () =>
      [...ARTICLES]
        .sort((a, b) => (viewCounts[b.slug] ?? b.views) - (viewCounts[a.slug] ?? a.views))
        .slice(0, 7),
    [viewCounts]
  );

  const opinionsArticles = useMemo(
    () => ARTICLES.filter((a) => a.category === 'opinions'),
    []
  );

  // Route matching
  const { route, query } = routeState;
  const articleMatch = route.startsWith('/article/')
    ? route.replace('/article/', '')
    : null;
  const categoryMatch = route.startsWith('/category/')
    ? (route.replace('/category/', '') as CategorySlug)
    : null;

  const activeArticle = articleMatch
    ? ARTICLES.find((a) => a.slug === articleMatch) || ARTICLES[0]
    : null;

  // Dynamic SEO Updates per route
  useEffect(() => {
    if (activeArticle) {
      const author = AUTHORS[activeArticle.authorId];
      updateDocumentSeo({
        title: `${activeArticle.title} | مدار التقنية`,
        description: activeArticle.summary,
        type: 'article',
        image: activeArticle.image,
        article: activeArticle,
        authorName: author?.name,
      });
    } else if (categoryMatch) {
      const cat = CATEGORIES.find((c) => c.slug === categoryMatch);
      updateDocumentSeo({
        title: `${cat?.name || 'الأخبار'} | مدار التقنية`,
        description: cat?.description || 'تغطية تقنية وأمنية متخصصة من مجلة مدار التقنية.',
        type: 'website',
      });
    } else if (route === '/search') {
      updateDocumentSeo({
        title: `نتائج البحث: ${query} | مدار التقنية`,
        description: 'البحث في أرشيف أخبار الأمن السيبراني والذكاء الاصطناعي والتكنولوجيا.',
      });
    } else if (route === '/profile') {
      updateDocumentSeo({
        title: 'ملف الباحث والحسابات الرسمية | أحمد مثنى حسن | مدار التقنية',
        description:
          'الملف الرسمي لباحث الأمن السيبراني أحمد مثنى حسن (Cyber_313) والحسابات الرسمية على المنصات التقنية.',
        image: '/assets/aistudio/image_c7f90a37.png',
      });
    } else if (route === '/all-news') {
      updateDocumentSeo({
        title: 'جميع الأخبار والتقارير | مدار التقنية',
        description: 'الأرشيف الكامل لأخبار وتقارير وتحقيقات مجلة مدار التقنية.',
      });
    } else {
      updateDocumentSeo({
        title: 'مدار التقنية | بوابة أخبار الأمن السيبراني والذكاء الاصطناعي والتكنولوجيا',
        description:
          'مدار التقنية — بوابة إخبارية رقمية متخصصة تغطي أخبار الأمن السيبراني، الذكاء الاصطناعي، الاختراق الأخلاقي، التحقيقات الرقمية، ومسابقات CTF لحظة بلحظة.',
      });
    }
  }, [activeArticle, categoryMatch, query, route]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameCat = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.category === activeArticle.category
    );
    const others = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.category !== activeArticle.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [activeArticle]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F3F3F3] dark:bg-[#0E1015] text-[#222222] dark:text-[#E5E7EB]">
      <Header
        currentRoute={route}
        onNavigate={(r) => navigate(r)}
        searchQuery={query}
        onSearchSubmit={handleSearch}
        fontScale={fontScale}
        onFontScaleChange={setFontScale}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        accounts={accounts}
      />

      <BreakingTicker
        items={breakingItems}
        onAddBreaking={handleAddBreaking}
        onDeleteBreaking={handleDeleteBreaking}
        onResetBreaking={handleResetBreaking}
        onOpenArticle={openArticle}
      />

      <main className="flex-1 pb-6 space-y-6">
        {activeArticle ? (
          <ArticlePage
            article={activeArticle}
            relatedArticles={relatedArticles}
            mostReadArticles={mostReadArticles}
            viewCounts={viewCounts}
            onNavigate={(r) => navigate(r)}
            onOpenArticle={openArticle}
            onSearchTag={handleSearch}
          />
        ) : categoryMatch ? (
          <ArchiveAndCategoryView
            mode="category"
            categorySlug={categoryMatch}
            articles={ARTICLES}
            mostReadArticles={mostReadArticles}
            viewCounts={viewCounts}
            onOpenArticle={openArticle}
            onNavigate={(r) => navigate(r)}
            onSearchSubmit={handleSearch}
          />
        ) : route === '/all-news' ? (
          <ArchiveAndCategoryView
            mode="all"
            articles={ARTICLES}
            mostReadArticles={mostReadArticles}
            viewCounts={viewCounts}
            onOpenArticle={openArticle}
            onNavigate={(r) => navigate(r)}
            onSearchSubmit={handleSearch}
          />
        ) : route === '/search' ? (
          <ArchiveAndCategoryView
            mode="search"
            searchQuery={query}
            articles={ARTICLES}
            mostReadArticles={mostReadArticles}
            viewCounts={viewCounts}
            onOpenArticle={openArticle}
            onNavigate={(r) => navigate(r)}
            onSearchSubmit={handleSearch}
          />
        ) : route === '/about' ? (
          <InstitutionalPages page="about" onNavigate={(r) => navigate(r)} />
        ) : route === '/privacy' ? (
          <InstitutionalPages page="privacy" onNavigate={(r) => navigate(r)} />
        ) : route === '/contact' ? (
          <InstitutionalPages page="contact" onNavigate={(r) => navigate(r)} />
        ) : route === '/architecture' ? (
          <InstitutionalPages page="architecture" onNavigate={(r) => navigate(r)} />
        ) : route === '/profile' ? (
          <div className="pt-5">
            <AuthorAccountsSpotlight
              accounts={accounts}
              onSaveAccounts={handleSaveAccounts}
              onResetAccounts={handleResetAccounts}
              onOpenArticle={openArticle}
            />
          </div>
        ) : (
          /* Homepage News Portal Layout (Shafaq-inspired dense editorial rhythm) */
          <>
            <HeroSection
              featuredArticles={featuredArticles}
              latestArticles={latestArticles}
              onOpenArticle={openArticle}
              onNavigate={(r) => navigate(r)}
            />

            {/* Full Portrait & Official Accounts Showcase (Responsive for Mobile & Laptop) */}
            <AuthorAccountsSpotlight
              accounts={accounts}
              onSaveAccounts={handleSaveAccounts}
              onResetAccounts={handleResetAccounts}
              onOpenArticle={openArticle}
            />

            {/* Primary Sections + Most Read Sticky Sidebar */}
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-8 space-y-5">
                  <CategorySectionBlock
                    title="الأمن السيبراني"
                    categorySlug="cybersecurity"
                    articles={ARTICLES.filter((a) => a.category === 'cybersecurity')}
                    onOpenArticle={openArticle}
                    onViewAll={(slug) => navigate(`/category/${slug}`)}
                  />
                  <CategorySectionBlock
                    title="الذكاء الاصطناعي"
                    categorySlug="ai"
                    articles={ARTICLES.filter((a) => a.category === 'ai')}
                    onOpenArticle={openArticle}
                    onViewAll={(slug) => navigate(`/category/${slug}`)}
                  />
                  <CategorySectionBlock
                    title="التكنولوجيا"
                    categorySlug="technology"
                    articles={ARTICLES.filter((a) => a.category === 'technology')}
                    onOpenArticle={openArticle}
                    onViewAll={(slug) => navigate(`/category/${slug}`)}
                  />
                  <CategorySectionBlock
                    title="الشبكات"
                    categorySlug="networks"
                    articles={ARTICLES.filter((a) => a.category === 'networks')}
                    onOpenArticle={openArticle}
                    onViewAll={(slug) => navigate(`/category/${slug}`)}
                  />
                </div>

                <aside className="lg:col-span-4">
                  <MostReadSidebar
                    articles={mostReadArticles}
                    onOpenArticle={openArticle}
                    onSearchTag={handleSearch}
                    viewCounts={viewCounts}
                  />
                </aside>
              </div>
            </div>

            {/* Multimedia Dark Band */}
            <MultimediaSection
              items={MULTIMEDIA_ITEMS}
              onOpenArticle={openArticle}
            />

            {/* Opinions & Technical Analyses */}
            <OpinionsSection
              articles={opinionsArticles}
              onOpenArticle={openArticle}
              onViewAll={() => navigate('/category/opinions')}
            />

            {/* Secondary Editorial Sections */}
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-5">
              <CategorySectionBlock
                title="التحقيقات الرقمية"
                categorySlug="forensics"
                articles={ARTICLES.filter((a) => a.category === 'forensics')}
                onOpenArticle={openArticle}
                onViewAll={(slug) => navigate(`/category/${slug}`)}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <CategorySectionBlock
                  title="أخبار التقنية"
                  categorySlug="tech-news"
                  articles={ARTICLES.filter((a) => a.category === 'tech-news')}
                  onOpenArticle={openArticle}
                  onViewAll={(slug) => navigate(`/category/${slug}`)}
                  columns={3}
                />
                <CategorySectionBlock
                  title="مراجعات"
                  categorySlug="reviews"
                  articles={ARTICLES.filter((a) => a.category === 'reviews')}
                  onOpenArticle={openArticle}
                  onViewAll={(slug) => navigate(`/category/${slug}`)}
                  columns={3}
                />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer onNavigate={(r) => navigate(r)} accounts={accounts} />
    </div>
  );
}

export default App;
