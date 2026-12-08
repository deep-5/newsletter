import React, { useState } from 'react';
import { ArrowRight, BarChart3, Globe, Sparkles } from 'lucide-react';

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
      aria-label="Daily AI tools directory"
      className="grid grid-cols-1 md:grid-cols-12 gap-3"
    >
      {/* Left Main Command Bento (Black Charcoal + Vibrant Blue + Click Lime) */}
      <div className="md:col-span-8 relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm">
        {/* Subtle Vibrant Blue ambient glow in bottom-right */}
        <div
          className="pointer-events-none absolute -bottom-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.75) 0%, rgba(3, 103, 252, 0.15) 60%, transparent 80%)',
          }}
        />

        <div className="relative space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
              <Sparkles className="w-3 h-3" />
              STARTUP PROMOTION &amp; LAUNCHES
            </span>
            <span className="text-[11px] font-medium text-white/65">
              +30 startups &amp; AI tools featured daily
            </span>
          </div>

          <div>
            <h1 className="text-[20px] sm:text-[23px] font-bold tracking-tight text-white leading-snug">
              Launch and promote your startup
            </h1>
            <p className="mt-1.5 text-[13px] text-white/75 leading-relaxed">
              Get your AI or SaaS startup in front of founders, builders, and early adopters — plus 30 newly reviewed tools published daily across balanced categories ({totalCategories} categories live).
            </p>
          </div>
        </div>

        {/* Sleek Dark Command Input + Click Lime CTA */}
        <form
          onSubmit={handleSubmit}
          className="relative rounded-xl bg-white/10 border border-white/15 p-1.5 flex flex-col sm:flex-row gap-2 backdrop-blur-xs"
        >
          <div className="relative flex-1">
            <Globe className="pointer-events-none w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://yourstartup.com"
              className="w-full h-10 rounded-lg bg-transparent pl-9 pr-3 text-[13px] text-white placeholder:text-white/45 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#D2F801] text-[#161616] hover:brightness-95 px-4 text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap shrink-0 shadow-xs"
          >
            <span>Promote startup</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Right Directory Telemetry Bento */}
      <div className="md:col-span-4 rounded-2xl border border-line bg-surface p-4 flex flex-col justify-between gap-3 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-semibold text-ink">Directory pulse</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2 py-0.5 text-[10px] font-semibold text-[#0367FC] dark:text-[#66a3ff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0367FC]" />
            Daily Live
          </span>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-1 gap-2">
          <div className="rounded-xl bg-sunk/80 border border-line/70 px-3 py-2 flex flex-col md:flex-row md:items-center md:justify-between">
            <span className="text-[11px] text-muted">Tools live</span>
            <strong className="text-[15px] font-bold text-ink tabular-nums">
              {totalProducts}
            </strong>
          </div>
          <div className="rounded-xl bg-sunk/80 border border-line/70 px-3 py-2 flex flex-col md:flex-row md:items-center md:justify-between">
            <span className="text-[11px] text-muted">Categories</span>
            <strong className="text-[15px] font-bold text-ink tabular-nums">
              {totalCategories}
            </strong>
          </div>
          <div className="rounded-xl bg-sunk/80 border border-line/70 px-3 py-2 flex flex-col md:flex-row md:items-center md:justify-between">
            <span className="text-[11px] text-muted">Alternatives</span>
            <strong className="text-[15px] font-bold text-ink tabular-nums">
              {totalAlternatives}
            </strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleStats}
          aria-expanded={statsOpen}
          className={`w-full h-10 rounded-xl px-3 text-[12.5px] font-semibold transition-colors inline-flex items-center justify-center gap-2 ${
            statsOpen
              ? 'bg-[#0367FC] text-white'
              : 'bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] hover:bg-[#0367FC] hover:text-white'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>{statsOpen ? 'Hide analytics' : 'View analytics'}</span>
        </button>
      </div>
    </section>
  );
};
