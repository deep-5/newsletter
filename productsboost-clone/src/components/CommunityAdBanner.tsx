import React, { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { BookedAd } from '../types';
import { getAdDayProgress } from '../utils/adSchedule';
import { DEMO_SAMPLE_ADS } from '../data/demoAds';

export const UIUX_COMMUNITY_AD = {
  brandName: 'Join our UI/UX Design Community',
  shortTitle: 'UI/UX Design Community',
  description:
    'A space where designers share ideas, trends, and practical tips. Learn something new, improve your design skills, and connect with like-minded creatives.',
  ctaText: 'Join the community',
  url: 'https://chat.whatsapp.com/HJ2V5txnytDLPaWDKb1yKw',
  startDate: '2026-12-07',
  durationDays: 7,
} as const;

interface CommunityAdBannerProps {
  variant?: 'row' | 'card' | 'compact';
  badge?: string;
  activeAd?: BookedAd | null;
  ads?: BookedAd[];
}

/**
 * Shared promotional banner for active sub-page / community sponsors
 * rendered across featured feed, detail pages, stacks, and category placements.
 * Always starts with UI/UX Design Community (index 0) and rotates every 15s across active ads.
 */
export const CommunityAdBanner: React.FC<CommunityAdBannerProps> = ({
  variant = 'row',
  badge = 'COMMUNITY SPOTLIGHT',
  activeAd,
  ads,
}) => {
  const rotationList = ads && ads.length > 0 ? ads : activeAd ? [activeAd] : DEMO_SAMPLE_ADS;
  const [rotationIdx, setRotationIdx] = useState(0);

  useEffect(() => {
    setRotationIdx(0);
  }, [rotationList.length]);

  useEffect(() => {
    if (activeAd === null || rotationList.length <= 1) return;
    const timer = window.setInterval(() => {
      setRotationIdx((prev) => (prev + 1) % rotationList.length);
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [activeAd, rotationList.length]);

  if (activeAd === null) {
    return null;
  }

  const currentAd = activeAd ?? rotationList[rotationIdx % rotationList.length];
  const brandName = currentAd?.brandName || UIUX_COMMUNITY_AD.brandName;
  const description = currentAd?.headline || UIUX_COMMUNITY_AD.description;
  const ctaText = currentAd?.ctaText || UIUX_COMMUNITY_AD.ctaText;
  const rawUrl = currentAd?.url || UIUX_COMMUNITY_AD.url;
  const url = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;

  const dayProgress = getAdDayProgress({
    id: currentAd?.id,
    spot: currentAd?.spot || 'subpage',
    weekLabel: currentAd?.weekLabel,
    startDate: currentAd?.startDate || UIUX_COMMUNITY_AD.startDate,
    durationDays: currentAd?.durationDays || UIUX_COMMUNITY_AD.durationDays,
  });

  if (variant === 'compact') {
    return (
      <div className="rounded-xl border border-[#0367FC]/30 bg-[#ebf3ff]/70 dark:bg-[#0c1e3a]/75 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#0367FC] text-white flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[13.5px] font-bold text-ink">
                {brandName}
              </span>
              <span className="rounded bg-[#D2F801] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#161616]">
                {badge}
              </span>
              <span className="rounded-md bg-surface border border-line px-1.5 py-0.5 text-[9.5px] font-bold text-ink tabular-nums">
                {dayProgress.shortLabel}
              </span>
            </div>
            <p className="text-[12px] text-ink-soft mt-0.5 leading-snug">
              {description}
            </p>
          </div>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 py-2 text-[12px] font-semibold transition-colors shrink-0 shadow-2xs"
        >
          <span>{ctaText}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-5 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.85) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#161616]">
                <Sparkles className="w-3 h-3" />
                {badge}
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9.5px] font-bold text-white tabular-nums">
                {dayProgress.shortLabel}
              </span>
            </div>
            <h3 className="text-[16px] sm:text-[18px] font-bold leading-snug text-white">
              {brandName}
            </h3>
            <p className="text-[12.5px] text-white/80 leading-relaxed max-w-xl">
              {description}
            </p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#D2F801] text-[#161616] hover:opacity-90 px-4 py-2.5 text-[12.5px] font-bold transition-opacity shrink-0 shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{ctaText}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="row-card is-boosted px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <div className="w-11 h-11 rounded-xl bg-[#0367FC] text-white flex items-center justify-center shrink-0 shadow-2xs">
          <MessageCircle className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[14.5px] font-bold text-ink">
              {brandName}
            </span>
            <span className="rounded bg-[#D2F801] px-1.5 py-0.5 text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#161616]">
              {badge}
            </span>
            <span className="rounded-md bg-sunk border border-line px-1.5 py-0.5 text-[9.5px] font-bold text-ink tabular-nums">
              {dayProgress.shortLabel}
            </span>
          </div>
          <p className="text-[12px] text-ink-soft mt-0.5 leading-snug">
            {description}
          </p>
        </div>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 py-2 text-[12px] font-semibold transition-colors shrink-0 shadow-2xs"
      >
        <span>{ctaText}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};
