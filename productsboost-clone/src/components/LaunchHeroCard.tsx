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

const AI_DISCOVERY_DOMAINS = [
  { name: 'ChatGPT', domain: 'chatgpt.com' },
  { name: 'Claude', domain: 'claude.ai' },
  { name: 'Grok', domain: 'x.ai' },
  { name: 'Perplexity', domain: 'perplexity.ai' },
  { name: 'Google', domain: 'google.com' },
];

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
      {/* Subtle lime-green ambient glow matching reference */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full opacity-55 dark:opacity-15 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(190, 242, 100, 0.55) 0%, rgba(163, 230, 53, 0.15) 55%, transparent 75%)',
        }}
      />

      <div className="relative space-y-4">
        {/* Title + Overlapping AI Logos */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[19px] sm:text-[22px] font-bold tracking-tight text-ink leading-snug">
              Get your startup discovered by makers &amp; AI
            </h1>
            <div className="flex items-center -space-x-1.5 shrink-0">
              {AI_DISCOVERY_DOMAINS.map((ai) => (
                <div
                  key={ai.domain}
                  title={ai.name}
                  className="w-6 h-6 rounded-full border-2 border-surface bg-white shadow-2xs overflow-hidden flex items-center justify-center p-0.5"
                >
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(ai.domain)}&sz=32`}
                    alt={ai.name}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-1 text-[13px] text-muted leading-relaxed">
            Launch free: a permanent product page for the maker community and AI assistants.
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
            className="h-11 rounded-xl bg-[#0f172a] dark:bg-white text-white dark:text-[#0f172a] px-5 text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 shadow-xs"
          >
            Launch your product free
          </button>
        </form>

        {/* Bottom Stats + Open stats Toggle Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#65a30d]" />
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
            <BarChart3 className="w-3.5 h-3.5 text-[#65a30d]" />
            <span>{statsOpen ? 'Hide stats' : 'Open stats'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#65a30d]" />
          </button>
        </div>
      </div>
    </section>
  );
};
