import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { RoutePath } from '../types';
import { AiraBoostLogo } from '../components/Icons';

interface AboutPageProps {
  totalProducts: number;
  totalCategories: number;
  totalAlternatives: number;
  onNavigate: (route: RoutePath) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  totalProducts,
  totalCategories,
  totalAlternatives,
  onNavigate,
}) => {
  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      {/* Charcoal + Vibrant Blue Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-6 sm:p-8 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.8) 0%, rgba(3, 103, 252, 0.12) 60%, transparent 80%)',
          }}
        />
        <div className="relative space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
              <Sparkles className="w-3 h-3" />
              ABOUT AIRABOOST
            </span>
            <span className="text-[11px] font-medium text-white/60">
              Hand-Curated Daily AI Directory
            </span>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <AiraBoostLogo size={42} />
            <div>
              <div className="text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-none">
                <span>AIRA</span>
                <span className="text-[#0367FC]">Boost</span>
              </div>
              <div className="text-[11.5px] text-white/60 mt-1">
                Personally researched, tested &amp; curated every day
              </div>
            </div>
          </div>

          <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight leading-snug max-w-2xl">
            I personally discover, check, and add useful AI tools here every day — no automated spam, no noise.
          </h1>

          <p className="text-[13.5px] text-white/75 leading-relaxed max-w-2xl">
            AIRABoost is my personal curated index for builders, developers, creators, and learners looking for genuinely practical AI tools. Instead of overwhelming feeds, I manually research products across coding, UI/UX design, video, agents, productivity, and open-source alternatives and publish clean listings with direct official links.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="h-10 rounded-xl bg-[#D2F801] text-[#161616] px-4 text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:brightness-95 transition-all"
            >
              <span>Explore daily tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/alternatives')}
              className="h-10 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white px-4 text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Browse open-source alternatives</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Live Directory Metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Curated AI tools', value: totalProducts.toLocaleString(), sub: 'Handpicked daily' },
          { label: 'Categories', value: totalCategories.toLocaleString(), sub: 'Balanced topics' },
          { label: 'Alternatives', value: totalAlternatives.toLocaleString(), sub: 'Open-source options' },
          { label: 'Official links', value: '100%', sub: 'Personally verified' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-4 space-y-1 shadow-2xs"
          >
            <div className="text-[22px] font-extrabold text-ink tabular-nums leading-none">
              {stat.value}
            </div>
            <div className="text-[12px] font-semibold text-ink-soft pt-1">{stat.label}</div>
            <div className="text-[11px] text-muted">{stat.sub}</div>
          </div>
        ))}
      </section>

      {/* 3 Pillars: How AIRABoost Works */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[17px] font-bold text-ink">How I curate AIRABoost</h2>
          <p className="text-[12.5px] text-muted mt-0.5">
            Built by hand to keep discovery fast, clean, and genuinely useful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] flex items-center justify-center">
              <SearchCheck className="w-4 h-4" />
            </div>
            <h3 className="text-[14.5px] font-bold text-ink">Found &amp; checked by hand</h3>
            <p className="text-[12.5px] text-muted leading-relaxed">
              Every tool on AIRABoost is personally researched, opened, and categorized by me before being added — focused on real utility rather than paid hype.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="text-[14.5px] font-bold text-ink">Balanced daily batches</h3>
            <p className="text-[12.5px] text-muted leading-relaxed">
              Daily drops spread across DevTools, Design, Video, AI Agents, Writing, and Productivity so every category gets fresh discoveries.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#D2F801] text-[#161616] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-[14.5px] font-bold text-ink">Searchable &amp; structured</h3>
            <p className="text-[12.5px] text-muted leading-relaxed">
              Compare tools side-by-side, explore open-source alternatives, and jump straight to official links with instant <span className="font-mono text-ink">Ctrl K</span> search.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Live Updates Card */}
      <section className="rounded-2xl border border-[#0367FC]/25 bg-[#ebf3ff]/70 dark:bg-[#0c1e3a]/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AiraBoostLogo size={38} />
          <div>
            <h3 className="text-[14px] font-bold text-ink">Get daily AI updates directly</h3>
            <p className="text-[12.5px] text-muted mt-0.5">
              Follow my official WhatsApp and Telegram channels where I share newly discovered AI tools every day.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="https://t.me/aira_update"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 rounded-xl border border-line bg-surface hover:bg-sunk px-3.5 text-[12px] font-semibold text-ink inline-flex items-center gap-1 transition-colors"
          >
            <span>Telegram</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
          </a>
          <a
            href="https://whatsapp.com/channel/0029VbC1KWlICVfsFtYhmZ3B"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 text-[12px] font-semibold inline-flex items-center gap-1 transition-colors"
          >
            <span>WhatsApp Channel</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
};
