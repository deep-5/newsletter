export type ThemeMode = 'light' | 'system' | 'dark';

export type RoutePath =
  | '/'
  | '/products'
  | '/guides'
  | '/leaderboard'
  | '/categories'
  | '/search'
  | '/alternatives'
  | `/alternatives/${string}`
  | '/pricing'
  | '/sponsor'
  | '/submit'
  | '/dashboard'
  | '/login'
  | '/about'
  | '/boost-your-product'
  | '/privacy'
  | '/terms'
  | '/cookies'
  | '/refunds'
  | '/contact'
  | `/p/${string}`;

export interface LaunchProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  domain: string;
  url: string;
  visits: number;
  votes: number;
  makerName: string;
  makerInitial: string;
  makerColor?: string;
  boosted?: boolean;
  verified?: boolean;
  week: number;
  year: number;
  logoBg: string;
  logoFg: string;
  logoIcon: string; // emoji, short glyph, or SVG variant key
  launchedAt: string;
  pricing?: 'Free' | 'Freemium' | 'Paid';
  screenshot?: string;
  tags?: string[];
  features?: string[];
}

export interface WeekInfo {
  week: number;
  year: number;
  label: string;
  dateRange: string;
  status: 'live' | 'past' | 'upcoming';
  timeLeft?: string;
  monthLabel?: string;
  views24h: number;
  users24h: number;
  liveUsers: number;
  weekViews: number;
  launchedCount: number;
  upvotesCount: number;
  sparkline: number[];
}

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
  updatedAt: string;
  bullets: string[];
}

export interface WinnerArchiveWeek {
  week: number;
  year: number;
  dateRange: string;
  winners: {
    rank: 1 | 2 | 3;
    name: string;
    slug: string;
    tagline: string;
    votes: number;
    category: string;
    domain: string;
    logoBg: string;
    logoFg: string;
    logoIcon: string;
  }[];
}

export interface BookedAd {
  id: string;
  spot: 'featured' | 'sidebar';
  brandName: string;
  headline: string;
  url: string;
  ctaText: string;
  weekLabel: string;
  bannerUrl?: string;
}
