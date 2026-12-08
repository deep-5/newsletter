import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, Sparkles, X } from 'lucide-react';
import { BookedAd, RoutePath } from '../types';

interface FloatingSponsorAdProps {
  ads: BookedAd[];
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

function extractDomain(rawUrl: string): string {
  try {
    const normalized = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    return new URL(normalized).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/**
 * OpenAlternative-inspired floating bottom-right Ad card styled with AIRABoost tokens.
 * Displays active booked sponsor ads without introducing mock/fake ad entries.
 */
export const FloatingSponsorAd: React.FC<FloatingSponsorAdProps> = ({
  ads,
  currentRoute,
  onNavigate,
}) => {
  const [dismissed, setDismissed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeAd = useMemo(() => {
    const uniqueByBrand = new Map<string, BookedAd>();
    for (const ad of ads) {
      if (!ad.brandName || !ad.url || ad.id === 'default-airaboost-spotlight') continue;
      const key = ad.brandName.trim().toLowerCase();
      if (!uniqueByBrand.has(key)) uniqueByBrand.set(key, ad);
    }
    const list = Array.from(uniqueByBrand.values());
    if (list.length === 0) return null;
    // Prefer external product/tool sponsor first if available alongside community ad
    const preferred = list.find((a) => !a.url.includes('whatsapp.com'));
    return preferred || list[0];
  }, [ads]);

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
  const isCommunity = activeAd.url.includes('whatsapp.com');

  return (
    <aside
      aria-label="Sponsored advertisement"
      className="fixed bottom-4 right-4 z-40 hidden xl:block w-[274px]"
    >
      {/* Outer double-ring container matching OpenAlternative's floating card */}
      <div className="relative rounded-2xl border border-line bg-surface/95 backdrop-blur-md p-1 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)] group transition-all hover:border-[#0367FC]/45">
        {/* Perched top-right 'Ad' badge straddling outer border */}
        <div className="absolute -top-2.5 right-3 flex items-center gap-1 z-10">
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
            className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity inline-flex items-center justify-center w-4 h-4 rounded-md border border-line bg-surface text-muted hover:text-ink shadow-2xs"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        </div>

        {/* Inner surface card */}
        <a
          href={href}
          target={isInternal ? undefined : '_blank'}
          rel={isInternal ? undefined : 'noopener noreferrer'}
          onClick={(e) => {
            if (isInternal) {
              e.preventDefault();
              onNavigate(href as RoutePath);
            }
          }}
          className="block rounded-xl border border-line/80 bg-surface p-3.5 space-y-2.5 hover:bg-sunk/40 transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {faviconUrl && !imgFailed ? (
                <div className="w-7 h-7 rounded-lg border border-line bg-white dark:bg-[#1e1e24] flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                  <img
                    src={faviconUrl}
                    alt=""
                    aria-hidden="true"
                    onError={() => setImgFailed(true)}
                    className="w-4 h-4 object-contain"
                  />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-lg bg-[#0367FC] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  {isCommunity ? (
                    <MessageCircle className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                </div>
              )}
              <span className="text-[14px] font-bold tracking-tight text-ink group-hover:text-[#0367FC] transition-colors truncate">
                {activeAd.brandName}
              </span>
            </div>

            <ArrowUpRight className="w-3.5 h-3.5 text-faint group-hover:text-[#0367FC] shrink-0 transition-colors" />
          </div>

          <p className="text-[12.5px] leading-relaxed text-muted line-clamp-3">
            {activeAd.headline}
          </p>

          <div className="pt-1 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#0367FC] dark:text-[#66a3ff] inline-flex items-center gap-1">
              {activeAd.ctaText || 'Learn more'}
            </span>
            <span
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onNavigate('/sponsor');
              }}
              className="text-faint hover:text-ink transition-colors cursor-pointer"
            >
              Sponsor spot
            </span>
          </div>
        </a>
      </div>
    </aside>
  );
};
