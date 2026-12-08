import { BookedAd } from '../types';
import { UIUX_COMMUNITY_AD } from '../components/CommunityAdBanner';

export const DEMO_SAMPLE_ADS: BookedAd[] = [
  {
    id: 'uiux-featured-spot',
    spot: 'featured',
    brandName: UIUX_COMMUNITY_AD.brandName,
    headline: UIUX_COMMUNITY_AD.description,
    url: UIUX_COMMUNITY_AD.url,
    ctaText: UIUX_COMMUNITY_AD.ctaText,
    weekLabel: 'Feed Spotlight · 7 Days',
    startDate: '2026-12-07',
    durationDays: 7,
    ownerEmail: 'deepkumarnandvana8134@gmail.com',
  },
  {
    id: 'uiux-sidebar-spot-1',
    spot: 'sidebar',
    brandName: UIUX_COMMUNITY_AD.brandName,
    headline: UIUX_COMMUNITY_AD.description,
    url: UIUX_COMMUNITY_AD.url,
    ctaText: UIUX_COMMUNITY_AD.ctaText,
    weekLabel: 'Spot 1 · 7 Days',
    startDate: '2026-12-07',
    durationDays: 7,
    ownerEmail: 'deepkumarnandvana8134@gmail.com',
  },
  {
    id: 'demo-sidebar-2',
    spot: 'sidebar',
    brandName: 'Perplexity Pro',
    headline: 'Real-time AI answer engine with live citations for researchers & teams.',
    url: 'https://perplexity.ai',
    ctaText: 'Search free',
    weekLabel: 'Spot 2 · 7 Days',
    startDate: '2026-12-06',
    durationDays: 7,
    ownerEmail: 'growth@perplexity.ai',
  },
];
