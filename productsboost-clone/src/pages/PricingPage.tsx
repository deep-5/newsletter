import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Rocket,
  Sparkles,
  Megaphone,
  LayoutGrid,
  ChevronDown,
  ShieldCheck,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { RoutePath } from '../types';
import { AdPlacementShowcase } from '../components/AdPlacementShowcase';

interface PricingPageProps {
  onNavigate: (route: RoutePath) => void;
  featuredPriceUsd?: number;
  sidebarPriceUsd?: number;
  floatingPriceUsd?: number;
  subpagePriceUsd?: number;
}

const COMPARISON_ROWS = [
  { feature: 'Listed on daily AI directory', free: 'Included', boost: 'Priority top placement' },
  { feature: 'Dedicated public tool page', free: 'Included', boost: 'Included + Similar tools' },
  { feature: 'Blue verified badge', free: '—', boost: 'Included' },
  { feature: 'Highlighted Vibrant Blue card', free: '—', boost: 'Included' },
  { feature: 'Dofollow website link', free: 'Standard', boost: 'Permanent dofollow' },
  { feature: 'Go-live timing', free: 'Next daily batch', boost: 'Instant priority' },
];

const PRICING_FAQS = [
  {
    q: 'How do daily tool launches work?',
    a: 'We find and add 30 new AI tools across balanced categories every single day. Submit your product any day — free submissions enter our daily queue, while Boost ($4.99) publishes with instant priority.',
  },
  {
    q: 'How does Featured Boost priority work?',
    a: 'Featured Boost ($4.99 one-time) highlights your card in Vibrant Blue, grants the blue verified checkmark, positions your launch at the top of the directory, and adds a permanent dofollow backlink.',
  },
  {
    q: 'How do the ad placements and durations work?',
    a: 'Feed Spotlight Banner ($10 / 7 days) sits under rank #3, Right Sidebar Cards ($5 / 7 days) appear beside every page, Sub-Pages Banners ($5 / 7 days) run inside /alternatives, /categories & /stacks, and the Floating 15s Corner Ad runs for a full 30 days (1 Month) at $10.',
  },
  {
    q: 'Are there any recurring subscriptions?',
    a: 'Never. Both Boost listings ($4.99) and sponsorships ($5 / 7 days or $10) are simple one-time payments with zero auto-renewals.',
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({
  onNavigate,
  featuredPriceUsd = 10,
  sidebarPriceUsd = 5,
  floatingPriceUsd = 10,
  subpagePriceUsd = 5,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="px-3 sm:px-5 py-6 space-y-7">
      {/* Original Charcoal + Vibrant Blue Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-6 sm:p-7 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -bottom-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.8) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
            SIMPLE ONE-TIME PRICING
          </span>
          <h1 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight">
            Launch free daily. Boost once for $4.99.
          </h1>
          <p className="text-[13.5px] text-white/75 max-w-xl leading-relaxed">
            No weekly lock-in and zero subscriptions. Submit your AI product any day of the week or upgrade visibility with a one-time boost.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-[12px] text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-[#D2F801]" />
              No subscriptions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D2F801]" />
              One-time checkout
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#D2F801]" />
              Instant activation
            </span>
          </div>
        </div>
      </section>

      {/* 2 Launch Plan Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Standard Daily Listing */}
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 flex flex-col justify-between space-y-6 shadow-2xs">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-sunk border border-line text-[11px] font-bold text-ink flex items-center justify-center">
                    1
                  </span>
                  <span className="text-[16px] font-bold text-ink">Standard Daily Listing</span>
                </div>
                <p className="text-[12px] text-muted mt-1">
                  Submit any day — zero cost, no card required.
                </p>
              </div>
              <div className="w-9 h-9 rounded-xl border border-line bg-sunk flex items-center justify-center shrink-0">
                <Rocket className="w-4 h-4 text-ink-soft" />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[34px] font-extrabold tracking-tight text-ink leading-none">$0</span>
              <span className="text-[12.5px] text-muted">forever</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
              {[
                'Listed in the daily AI directory across categories',
                'Dedicated public product page with official link',
                'Included in category & Ctrl+K search results',
                'Bookmarks, category tags & visit counter',
                'Similar launches recommendations',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-muted shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/submit')}
            className="w-full h-10 rounded-xl border border-line bg-surface hover:bg-sunk text-[13px] font-semibold text-ink flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Submit for free</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2. Featured Boost */}
        <div className="rounded-2xl border-2 border-[#0367FC] bg-[#ebf3ff]/65 dark:bg-[#0c1e3a]/80 p-5 sm:p-6 flex flex-col justify-between space-y-6 shadow-sm relative">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="w-6 h-6 rounded-lg bg-[#0367FC] text-white text-[11px] font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-[16px] font-bold text-ink">Featured Boost</span>
                  <span className="rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
                    Most popular
                  </span>
                </div>
                <p className="text-[12px] text-muted mt-1">
                  Instant priority &amp; standout blue showcase.
                </p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#0367FC] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[34px] font-extrabold tracking-tight text-ink leading-none">
                $4.99
              </span>
              <span className="text-[12.5px] text-muted">one-time</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
              {[
                'Everything in Standard Daily Listing',
                'Instant priority placement above free listings',
                'Blue verified checkmark & Featured badge',
                'Highlighted card frame on feed & detail page',
                'Permanent dofollow backlink to your domain',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0367FC] dark:text-[#66a3ff] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/submit')}
            className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <span>Boost for $4.99</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sponsorship & Ad Placements */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-[16px] font-bold text-ink">
              <Megaphone className="w-4 h-4 text-[#0367FC]" />
              <span>Ad Placements</span>
            </div>
            <p className="text-[12.5px] text-muted mt-0.5">
              Fixed-price sponsorships across our daily directory — 7-day banners ($5–$10) and 30-day 15s floating corner loop ($10).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor')}
            className="text-[12.5px] font-semibold text-[#0367FC] dark:text-[#66a3ff] hover:underline shrink-0"
          >
            Book ad spot &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#161616] dark:bg-white text-white dark:text-[#161616] text-[11px] font-bold flex items-center justify-center">
                    3
                  </span>
                  <span className="text-[15px] font-bold text-ink">Feed Spotlight</span>
                </div>
                <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                  1 Exclusive Slot
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-extrabold text-ink leading-none">
                  ${featuredPriceUsd}
                </span>
                <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Full-width sponsored banner positioned right below the top 3 daily tools.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-xl bg-[#161616] dark:bg-white text-white dark:text-[#161616] text-[12.5px] font-semibold hover:opacity-90 flex items-center justify-center gap-1 transition-opacity"
            >
              <span>Reserve Spotlight &middot; ${featuredPriceUsd}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#0367FC] text-white text-[11px] font-bold flex items-center justify-center">
                    15s
                  </span>
                  <span className="text-[15px] font-bold text-ink">Floating 15s Corner Ad</span>
                </div>
                <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                  30 Days (1 Month)
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-extrabold text-ink leading-none">
                  ${floatingPriceUsd}
                </span>
                <span className="text-[12px] text-muted">/ 30 days (1 Month)</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Sticky bottom-right corner ad rotating every 15s across directory pages for a full month.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <span>Book 15s Corner Ad &middot; ${floatingPriceUsd}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] text-[11px] font-bold flex items-center justify-center">
                    4
                  </span>
                  <span className="text-[15px] font-bold text-ink">Right Sidebar Card</span>
                </div>
                <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-medium text-muted inline-flex items-center gap-1">
                  <LayoutGrid className="w-3 h-3" />4 Slots
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-extrabold text-ink leading-none">
                  ${sidebarPriceUsd}
                </span>
                <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Dedicated visual card displayed beside every feed &amp; tool detail page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <span>Book this spot &middot; ${sidebarPriceUsd}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-sunk border border-line text-ink text-[11px] font-bold flex items-center justify-center">
                    +
                  </span>
                  <span className="text-[15px] font-bold text-ink">Sub-Pages Inline Banner</span>
                </div>
                <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-medium text-muted">
                  7 Days
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-extrabold text-ink leading-none">
                  ${subpagePriceUsd}
                </span>
                <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Inline sponsored banner inside /alternatives, /categories, /stacks &amp; tool detail pages.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-xl border border-line bg-surface hover:border-[#0367FC] text-ink text-[12.5px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <span>Book Sub-Pages &middot; ${subpagePriceUsd}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <AdPlacementShowcase />
      </div>

      {/* Comparison Table */}
      <div className="rounded-2xl border border-line bg-surface overflow-hidden">
        <div className="px-5 py-3.5 border-b border-line bg-sunk/60">
          <h2 className="text-[14.5px] font-bold text-ink">Compare listing tiers</h2>
        </div>
        <div className="divide-y divide-line text-[12.5px]">
          <div className="grid grid-cols-3 px-5 py-2.5 font-semibold text-muted bg-sunk/30">
            <span>Feature</span>
            <span>Standard ($0)</span>
            <span className="text-[#0367FC] dark:text-[#66a3ff]">Boost ($4.99)</span>
          </div>
          {COMPARISON_ROWS.map((row) => (
            <div key={row.feature} className="grid grid-cols-3 px-5 py-3 items-center gap-2">
              <span className="font-medium text-ink">{row.feature}</span>
              <span className="text-muted">{row.free}</span>
              <span className="font-semibold text-ink">{row.boost}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-3">
        <h2 className="text-[16px] font-bold text-ink">Frequently asked questions</h2>
        <div className="space-y-2">
          {PRICING_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-xl border border-line bg-surface overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-[13px] font-semibold text-ink hover:bg-sunk/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform shrink-0 ${
                      isOpen ? 'rotate-180 text-[#0367FC]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 text-[12.5px] text-muted leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
