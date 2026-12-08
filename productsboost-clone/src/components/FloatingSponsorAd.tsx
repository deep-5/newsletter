import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronRight, MessageCircle, Sparkles, X } from 'lucide-react';
import { BookedAd, LaunchProduct, RoutePath } from '../types';
import { getAdDayProgress } from '../utils/adSchedule';

interface FloatingSponsorAdProps {
  ads: BookedAd[];
  products: LaunchProduct[];
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  hideOnMobileOverlay?: boolean;
}

interface FloatingAdSlide {
  id: string;
  brandName: string;
  headline: string;
  url: string;
  ctaText: string;
  dayBadge: string;
  isCommunity?: boolean;
}

const ROTATION_INTERVAL_MS = 15_000;
const MAX_TOOL_SLIDES = 30;

function extractDomain(rawUrl: string): string {
  try {
    const normalized = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    return new URL(normalized).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/**
 * OpenAlternative-inspired floating bottom-right Ad card that rotates
 * every 15 seconds across active sponsor ads and verified directory tools.
 */
export const FloatingSponsorAd: React.FC<FloatingSponsorAdProps> = ({
  ads,
  products,
  currentRoute,
  onNavigate,
  hideOnMobileOverlay = false,
}) => {
  const [dismissed, setDismissed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const playlist = useMemo<FloatingAdSlide[]>(() => {
    const seen = new Set<string>();
    const slides: FloatingAdSlide[] = [];

    // 1) Owner-booked sponsor ads first (dedicated 'floating' bookings highest priority, external before WhatsApp)
    const spotRank = (spot: BookedAd['spot']) =>
      spot === 'floating' ? 0 : spot === 'featured' ? 1 : 2;
    const sponsorPriority = [...ads].sort((a, b) => {
      const rankDiff = spotRank(a.spot) - spotRank(b.spot);
      if (rankDiff !== 0) return rankDiff;
      const aWa = a.url.includes('whatsapp.com') ? 1 : 0;
      const bWa = b.url.includes('whatsapp.com') ? 1 : 0;
      return aWa - bWa;
    });

    for (const ad of sponsorPriority) {
      if (!ad.brandName || !ad.url || ad.id === 'default-airaboost-spotlight') continue;
      const key = ad.brandName.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const dayProgress = getAdDayProgress(ad);
      slides.push({
        id: `ad-${ad.id}`,
        brandName: ad.brandName,
        headline: ad.headline,
        url: ad.url,
        ctaText: ad.ctaText || 'Visit site',
        dayBadge: dayProgress.shortLabel,
        isCommunity: ad.url.includes('whatsapp.com'),
      });
    }

    // 2) Verified real tools from the live directory so rotation spans 30+ unique products
    let addedTools = 0;
    for (const tool of products) {
      if (addedTools >= MAX_TOOL_SLIDES) break;
      if (!tool.name || !tool.url || !tool.url.startsWith('http')) continue;
      if (!tool.tagline || tool.tagline.length > 130) continue;
      const key = tool.name.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const toolProgress = getAdDayProgress({
        spot: 'floating',
        startDate: tool.launchedAt || '2026-12-07',
        durationDays: 30,
      });
      slides.push({
        id: `tool-${tool.id}`,
        brandName: tool.name,
        headline: tool.tagline,
        url: tool.url,
        ctaText: 'Visit website',
        dayBadge: toolProgress.shortLabel,
      });
      addedTools++;
    }

    return slides;
  }, [ads, products]);

  const safeIndex = playlist.length > 0 ? activeIndex % playlist.length : 0;
  const activeAd = playlist[safeIndex] || null;

  useEffect(() => {
    if (dismissed || playlist.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % playlist.length);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [dismissed, playlist.length]);

  useEffect(() => {
    setImgFailed(false);
  }, [activeAd?.id]);

  // Keep Admin Console, auth, and sponsor checkout focused without floating overlay
  if (
    dismissed ||
    !activeAd ||
    currentRoute === '/admin' ||
    currentRoute === '/login' ||
    currentRoute === '/sponsor'
  ) {
    return null;
  }

  const href =
    activeAd.url.startsWith('http') || activeAd.url.startsWith('/')
      ? activeAd.url
      : `https://${activeAd.url}`;
  const isInternal = href.startsWith('/');
  const domain = isInternal ? '' : extractDomain(href);
  const faviconUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
    : '';

  return (
    <aside
      aria-label="Sponsored advertisement"
      className={`fixed bottom-[88px] inset-x-3 sm:left-auto sm:right-3 sm:w-[310px] lg:bottom-4 lg:right-4 lg:w-[274px] z-40 ${
        hideOnMobileOverlay ? 'hidden lg:block' : 'block'
      }`}
    >
      {/* Outer double-ring container matching OpenAlternative's floating card */}
      <div className="relative rounded-2xl border border-line bg-surface/95 backdrop-blur-md p-1 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)] group transition-all hover:border-[#0367FC]/45">
        {/* Perched top-right 'Ad' pill + manual next/dismiss controls (always tappable on mobile) */}
        <div className="absolute -top-2.5 right-3 flex items-center gap-1 z-10">
          {playlist.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setActiveIndex((prev) => (prev + 1) % playlist.length);
              }}
              aria-label="Next ad"
              title={`Next ad (${safeIndex + 1}/${playlist.length})`}
              className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-opacity inline-flex items-center justify-center w-5 h-5 lg:w-4 lg:h-4 rounded-md border border-line bg-surface text-muted hover:text-ink shadow-2xs"
            >
              <ChevronRight className="w-3 h-3 lg:w-2.5 lg:h-2.5" />
            </button>
          )}
          <span className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-semibold leading-none text-muted shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/20" />
            Ad
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label="Dismiss ad"
            title="Dismiss ad"
            className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-opacity inline-flex items-center justify-center w-5 h-5 lg:w-4 lg:h-4 rounded-md border border-line bg-surface text-muted hover:text-ink shadow-2xs"
          >
            <X className="w-3 h-3 lg:w-2.5 lg:h-2.5" />
          </button>
        </div>

        {/* Inner surface card with smooth fade + 15s countdown bar */}
        <a
          key={activeAd.id}
          href={href}
          target={isInternal ? undefined : '_blank'}
          rel={isInternal ? undefined : 'noopener noreferrer'}
          onClick={(e) => {
            if (isInternal) {
              e.preventDefault();
              onNavigate(href as RoutePath);
            }
          }}
          className="animate-ad-fade relative overflow-hidden block rounded-xl border border-line/80 bg-surface p-2.5 lg:p-3.5 space-y-1.5 lg:space-y-2.5 hover:bg-sunk/40 transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 lg:gap-2.5 min-w-0">
              {faviconUrl && !imgFailed ? (
                <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg border border-line bg-white dark:bg-[#1e1e24] flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                  <img
                    src={faviconUrl}
                    alt=""
                    aria-hidden="true"
                    onError={() => setImgFailed(true)}
                    className="w-3.5 h-3.5 lg:w-4 lg:h-4 object-contain"
                  />
                </div>
              ) : (
                <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg bg-[#0367FC] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  {activeAd.isCommunity ? (
                    <MessageCircle className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  ) : (
                    <Sparkles className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  )}
                </div>
              )}
              <span className="text-[13px] lg:text-[14px] font-bold tracking-tight text-ink group-hover:text-[#0367FC] transition-colors truncate">
                {activeAd.brandName}
              </span>
            </div>

            <ArrowUpRight className="w-3.5 h-3.5 text-faint group-hover:text-[#0367FC] shrink-0 transition-colors" />
          </div>

          <p className="text-[11.5px] lg:text-[12.5px] leading-snug lg:leading-relaxed text-muted line-clamp-1 lg:line-clamp-3">
            {activeAd.headline}
          </p>

          <div className="pt-0.5 lg:pt-1 flex items-center justify-between gap-2 text-[10.5px] lg:text-[11px]">
            <span className="font-semibold text-[#0367FC] dark:text-[#66a3ff] inline-flex items-center gap-1">
              {activeAd.ctaText}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="rounded bg-sunk border border-line px-1.5 py-0.5 text-[9.5px] font-bold text-ink tabular-nums">
                {activeAd.dayBadge}
              </span>
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onNavigate('/sponsor');
                }}
                className="text-faint hover:text-ink transition-colors cursor-pointer tabular-nums"
              >
                {safeIndex + 1}/{playlist.length}
              </span>
            </div>
          </div>

          {playlist.length > 1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-line/40"
            >
              <div
                key={`bar-${activeAd.id}-${safeIndex}`}
                className="h-full w-full bg-[#0367FC] animate-ad-progress"
              />
            </div>
          )}
        </a>
      </div>
    </aside>
  );
};
