import React from 'react';
import { ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import { BookedAd, RoutePath } from '../types';
import { INITIAL_PROPRIETARY_TARGETS, TOTAL_PROPRIETARY_COUNT } from '../data/openAlternativesData';
import { AiraBoostLogo } from './Icons';
import { getAdDayProgress } from '../utils/adSchedule';

interface RightSidebarProps {
  onNavigate: (route: RoutePath) => void;
  embedded?: boolean;
  sidebarAds?: BookedAd[];
  onSubscribeNewsletter?: (email: string, source?: string) => { ok: boolean; duplicate?: boolean };
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  onNavigate,
  embedded = false,
  sidebarAds = [],
}) => {
  return (
    <aside
      className={
        embedded
          ? 'w-full mt-6 lg:hidden'
          : 'hidden lg:block w-[300px] shrink-0 dot-border-l'
      }
    >
      <div className={embedded ? 'space-y-4' : 'px-4 pt-3 pb-8 space-y-4'}>
      {/* Featured Community & Partner Ads */}
      <div className="flex items-center justify-between px-0.5 pt-1">
        <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
          <Sparkles className="w-3.5 h-3.5 text-[#0367FC]" strokeWidth={2} />
          <span>Featured communities</span>
        </div>
      </div>

      {/* Booked Sidebar Ads (Top Sponsored Ad Cards) */}
      {sidebarAds.map((ad) => {
        const href = ad.url.startsWith('http') || ad.url.startsWith('/') ? ad.url : `https://${ad.url}`;
        const progress = getAdDayProgress(ad);
        return (
          <div key={ad.id} className="rounded-xl dot-border bg-surface p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-ink text-paper flex items-center justify-center text-xs font-bold shrink-0">
                  {ad.brandName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-ink leading-tight truncate">
                    {ad.brandName}
                  </div>
                  <div className="text-[10.5px] text-muted leading-tight">Sponsored</div>
                </div>
              </div>
              <span
                title={`Running day ${progress.currentDay} of ${progress.totalDays}`}
                className="rounded-md bg-sunk border border-line px-1.5 py-0.5 text-[10px] font-bold text-ink tabular-nums shrink-0"
              >
                {progress.shortLabel}
              </span>
            </div>

            {ad.bannerUrl ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg overflow-hidden border border-line bg-sunk aspect-video"
              >
                <img
                  src={ad.bannerUrl}
                  alt={ad.brandName}
                  className="w-full h-full object-cover"
                />
              </a>
            ) : (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block rounded-lg overflow-hidden border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] relative aspect-video text-left p-4 group"
              >
                <div className="flex flex-col justify-between h-full">
                  <span className="inline-flex self-start items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#161616]">
                    SPONSORED AD
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-snug">
                      {ad.brandName}
                    </div>
                    <div className="text-[10.5px] text-white/80 mt-0.5">
                      {ad.weekLabel}
                    </div>
                  </div>
                </div>
              </a>
            )}

            <p className="text-[12px] leading-[1.45] text-ink-soft">{ad.headline}</p>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface hover:bg-sunk px-3 py-1.5 text-[12px] font-medium text-ink transition-colors"
            >
              <span>{ad.ctaText || 'Try now'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
            </a>
          </div>
        );
      })}

      {/* Popular Alternatives */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
            <Shuffle className="w-3.5 h-3.5 text-muted" />
            <span>Popular Alternatives</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/alternatives')}
            className="text-[11.5px] text-muted hover:text-ink transition-colors"
          >
            Browse {TOTAL_PROPRIETARY_COUNT} &gt;
          </button>
        </div>

        <div className="rounded-xl dot-border bg-surface p-2 space-y-1">
          {INITIAL_PROPRIETARY_TARGETS.slice(0, 5).map((alt) => (
            <button
              key={alt.slug}
              type="button"
              onClick={() => onNavigate(`/alternatives/${alt.slug}`)}
              className="w-full flex items-center justify-between gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sunk text-left transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-md border border-line bg-sunk p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                  {alt.favicon ? (
                    <img src={alt.favicon} alt={alt.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[9px] font-bold text-ink-soft">
                      {alt.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-[12.5px] font-medium text-ink truncate">
                  {alt.name}
                </span>
              </div>
              <span className="text-[11px] text-muted shrink-0 tabular-nums">
                {alt.matchedCount || alt.count} alts
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* AIRA AI Updates on WhatsApp (replaces Daily AI Drops Digest) */}
      <div className="rounded-xl dot-border bg-[#ebf3ff] dark:bg-[#0c1a30] p-3.5 space-y-3">
        <div className="flex items-center gap-2.5">
          <AiraBoostLogo size={36} />
          <div className="min-w-0">
            <div className="text-[13px] font-bold text-ink leading-tight">
              AIRA AI Update
            </div>
            <div className="text-[11px] text-muted leading-tight mt-0.5">
              Official WhatsApp Channel
            </div>
          </div>
        </div>

        <p className="text-[11.5px] leading-[1.45] text-ink-soft">
          Daily AI tool launches, curated resources, and live updates sent directly on WhatsApp.
        </p>

        <a
          href="https://whatsapp.com/channel/0029VbC1KWlICVfsFtYhmZ3B"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-9 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
        >
          <span>Join WhatsApp Channel</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
      </div>
    </aside>
  );
};
