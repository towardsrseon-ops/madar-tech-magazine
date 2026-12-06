import { NewsArticle } from '../types/news';

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updateDocumentSeo(options: {
  title: string;
  description: string;
  type?: 'website' | 'article';
  image?: string;
  article?: NewsArticle;
  authorName?: string;
}) {
  const { title, description, type = 'website', image = '/assets/aistudio/image_c7f90a37.png', article, authorName } =
    options;

  const absoluteImageUrl = image.startsWith('http') ? image : window.location.origin + image;

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImageUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const canonicalUrl = window.location.origin + window.location.pathname + window.location.hash;
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!linkCanonical) {
    linkCanonical = document.createElement('link');
    linkCanonical.setAttribute('rel', 'canonical');
    document.head.appendChild(linkCanonical);
  }
  linkCanonical.setAttribute('href', canonicalUrl);

  const existingSchema = document.getElementById('dynamic-article-schema');
  if (existingSchema) {
    existingSchema.remove();
  }

  if (article) {
    const schemaScript = document.createElement('script');
    schemaScript.id = 'dynamic-article-schema';
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.summary,
      image: [window.location.origin + article.image],
      datePublished: article.publishedIso,
      dateModified: article.publishedIso,
      inLanguage: 'ar',
      articleSection: article.categoryName,
      keywords: article.tags.join(', '),
      author: {
        '@type': 'Person',
        name: authorName || 'هيئة تحرير مدار التقنية',
      },
      publisher: {
        '@type': 'Organization',
        name: 'مدار التقنية',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    });
    document.head.appendChild(schemaScript);
  }
}
