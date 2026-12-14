export type ThemeMode = 'light' | 'system' | 'dark';

export type RoutePath =
  | '/'
  | '/leaderboard'
  | '/categories'
  | '/stacks'
  | '/compare'
  | '/search'
  | '/alternatives'
  | `/alternatives/${string}`
  | '/skills'
  | '/pricing'
  | '/sponsor'
  | '/submit'
  | '/dashboard'
  | '/admin'
  | '/login'
  | '/about'
  | '/boost-your-product'
  | '/privacy'
  | '/terms'
  | '/cookies'
  | '/refunds'
  | '/contact'
  | `/p/${string}`;

export type ModerationStatus = 'pending' | 'approved' | 'rejected';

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
  moderationStatus?: ModerationStatus;
  submittedByEmail?: string;
  rejectionReason?: string;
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

export type AdSpotType = 'featured' | 'sidebar' | 'floating' | 'subpage';

export interface BookedAd {
  id: string;
  spot: AdSpotType;
  brandName: string;
  headline: string;
  url: string;
  ctaText: string;
  weekLabel: string;
  startDate?: string;
  durationDays?: number;
  bannerUrl?: string;
  ownerEmail?: string;
  status?: ModerationStatus;
  rejectionReason?: string;
  createdAt?: string;
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'maker' | 'admin';
  status: 'active' | 'banned';
  joinedAt: string;
  lastActiveAt: string;
  launchesCount: number;
  provider: 'local' | 'supabase';
}

export interface PaymentRecord {
  id: string;
  orderNumber: string;
  userEmail: string;
  plan: 'boost' | 'featured_ad' | 'sidebar_ad' | 'floating_ad' | 'subpage_ad';
  itemLabel: string;
  amountUsd: number;
  status: 'paid' | 'pending' | 'refunded';
  gateway: 'checkout_pending' | 'stripe_live' | 'manual';
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: string;
  status: 'active' | 'unsubscribed';
  subscribedAt: string;
}

export interface SearchLogEntry {
  query: string;
  count: number;
  lastSearchedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}

export interface SiteSettings {
  boostPriceUsd: number;
  featuredAdPriceUsd: number;
  sidebarAdPriceUsd: number;
  floatingAdPriceUsd: number;
  subpageAdPriceUsd: number;
  dailyDropSize: number;
  autoApproveSubmissions: boolean;
  maintenanceBanner: string;
}

export interface ToolReview {
  id: string;
  productId: string;
  authorName: string;
  authorEmail?: string;
  rating: number;
  comment: string;
  createdAt: string;
}
