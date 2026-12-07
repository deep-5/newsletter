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
    weekLabel: 'Feed Spotlight · Active',
    ownerEmail: 'deepkumarnandvana8134@gmail.com',
  },
  {
    id: 'uiux-sidebar-spot-1',
    spot: 'sidebar',
    brandName: UIUX_COMMUNITY_AD.brandName,
    headline: UIUX_COMMUNITY_AD.description,
    url: UIUX_COMMUNITY_AD.url,
    ctaText: UIUX_COMMUNITY_AD.ctaText,
    weekLabel: 'Spot 1 · Design Community',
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
    ownerEmail: 'growth@perplexity.ai',
  },
];
