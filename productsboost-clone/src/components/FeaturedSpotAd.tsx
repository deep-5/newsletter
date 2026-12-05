import React from 'react';
import { Megaphone, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BookedAd, RoutePath } from '../types';

interface FeaturedSpotAdProps {
  onNavigate: (route: RoutePath) => void;
  activeAd?: BookedAd;
}

export const FeaturedSpotAd: React.FC<FeaturedSpotAdProps> = ({ onNavigate, activeAd }) => {
  if (activeAd) {
    return (
      <li className="row-card is-boosted px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-h-[76px]">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-ink text-paper flex items-center justify-center font-bold text-sm shrink-0">
            {activeAd.brandName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold text-ink truncate">{activeAd.brandName}</span>
              <span className="rounded bg-gold-wash border border-gold/40 px-1.5 py-0.5 text-[9.5px] font-mono font-semibold uppercase tracking-wider text-[#7d5400] dark:text-[#fde68a]">
                SPONSORED
              </span>
            </div>
            <p className="text-[12px] text-muted mt-0.5 truncate">{activeAd.headline}</p>
          </div>
        </div>

        <a
          href={activeAd.url.startsWith('http') ? activeAd.url : `https://${activeAd.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink text-paper px-3.5 py-2 text-[12px] font-semibold hover:opacity-90 transition-opacity shrink-0"
        >
          <span>{activeAd.ctaText || 'Try now'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </li>
    );
  }

  return (
    <li className="ad-open px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-h-[76px]">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-11 h-11 rounded-xl bg-sunk border border-line flex items-center justify-center shrink-0">
          <Megaphone className="w-5 h-5 text-ink-soft" strokeWidth={1.8} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold text-ink">Your ad here</span>
            <span className="rounded bg-sunk border border-line px-1.5 py-0.5 text-[9.5px] font-mono font-semibold uppercase tracking-wider text-muted">
              SPONSORED
            </span>
          </div>
          <p className="text-[12px] text-muted mt-0.5">
            Featured spot under the top 3, all week · $29 / week · 1 slot per week
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('/sponsor')}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 py-2 text-[12px] font-semibold transition-colors shrink-0 shadow-2xs"
      >
        <span>Book this spot</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </li>
  );
};
