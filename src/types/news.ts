export type CategorySlug =
  | 'cybersecurity'
  | 'ai'
  | 'technology'
  | 'networks'
  | 'forensics'
  | 'tech-news'
  | 'opinions'
  | 'reviews';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
  bio: string;
}

export interface ArticleSectionBlock {
  heading?: string;
  paragraphs: string[];
  quote?: string;
  technicalNote?: {
    label: string;
    value: string;
  };
}

export interface CertificateHighlight {
  competition: string;
  subtitle: string;
  teamName: string;
  username: string;
  ranking: string;
  totalTeams: string;
  solvedChallenges: string;
  totalPoints: string;
  ctfDate: string;
  pdfUrl: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: CategorySlug;
  categoryName: string;
  authorId: string;
  publishedAt: string;
  publishedIso: string;
  updatedAt?: string;
  readTimeMinutes: number;
  views: number;
  image: string;
  imageCaption: string;
  isPortrait?: boolean;
  isFeatured?: boolean;
  isBreaking?: boolean;
  tags: string[];
  sections: ArticleSectionBlock[];
  certificate?: CertificateHighlight;
}

export interface SocialAccount {
  id: string;
  platform: string;
  handle: string;
  url: string;
}

export interface BreakingNewsItem {
  id: string;
  title: string;
  categoryName: string;
  articleSlug?: string;
  timestamp: string;
}

export interface MultimediaItem {
  id: string;
  title: string;
  duration: string;
  categoryName: string;
  thumbnail: string;
  summary: string;
  publishedAt: string;
  linkedArticleSlug: string;
  highlights: string[];
}
