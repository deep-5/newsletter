import React, { useState } from 'react';
import { BarChart3, Globe } from 'lucide-react';

interface LaunchHeroCardProps {
  totalProducts: number;
  totalCategories: number;
  totalAlternatives: number;
  statsOpen: boolean;
  onToggleStats: () => void;
  onQuickLaunch: (url: string) => void;
}

export const LaunchHeroCard: React.FC<LaunchHeroCardProps> = ({
  totalProducts,
  totalCategories,
  totalAlternatives,
  statsOpen,
  onToggleStats,
  onQuickLaunch,
}) => {
  const [urlInput, setUrlInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickLaunch(urlInput.trim());
  };

  return (
    <section
      aria-label="Launch your product"
      className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-2xs"
    >
      {/* Click Lime ambient glow (#D2F801) */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-55 dark:opacity-15 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(210, 248, 1, 0.55) 0%, rgba(210, 248, 1, 0.14) 55%, transparent 75%)',
        }}
      />

      <div className="relative space-y-4">
        {/* Old AIRABoost Headline & Subtitle */}
        <div>
          <h1 className="text-[19px] sm:text-[21px] font-bold tracking-tight text-ink leading-snug">
            Product launches this week
          </h1>
          <p className="mt-1 text-[13px] text-muted leading-relaxed">
            AIRABoost is a weekly launch board for indie makers. New SaaS, AI tools and side projects, ranked by upvotes from Monday to Sunday.
          </p>
        </div>

        {/* URL Input + Primary Launch Button */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Globe className="pointer-events-none w-4 h-4 text-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://yourproduct.com"
              className="w-full h-11 rounded-xl border border-line bg-surface pl-10 pr-3.5 text-[13.5px] text-ink placeholder:text-faint focus:border-line-strong focus:outline-none shadow-2xs"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-xl bg-[#161616] dark:bg-white text-white dark:text-[#161616] px-5 text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 shadow-xs"
          >
            Launch your product free
          </button>
        </form>

        {/* Bottom Stats + Open stats Toggle Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/25" />
              <strong className="font-semibold text-ink tabular-nums">
                {totalProducts}
              </strong>{' '}
              tools
            </span>
            <span>
              <strong className="font-semibold text-ink tabular-nums">
                {totalCategories}
              </strong>{' '}
              categories
            </span>
            <span>
              <strong className="font-semibold text-ink tabular-nums">
                {totalAlternatives}
              </strong>{' '}
              alternatives
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleStats}
            aria-expanded={statsOpen}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 hover:bg-sunk px-3 py-1 text-[12px] font-semibold text-ink transition-colors shadow-2xs"
          >
            <span className="w-5 h-5 rounded-md bg-[#D2F801] text-[#161616] flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5" />
            </span>
            <span>{statsOpen ? 'Hide stats' : 'Open stats'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0367FC]" />
          </button>
        </div>
      </div>
    </section>
  );
};
