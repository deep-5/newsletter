import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  LayoutGrid,
  Layers,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import { AdSpotType } from '../types';
import { AiraBoostLogo } from './Icons';

export type PlacementPreviewKey = AdSpotType;

interface AdPlacementShowcaseProps {
  selectedSpot?: AdSpotType;
  onSelectSpot?: (spot: AdSpotType) => void;
  brandName?: string;
  headline?: string;
  ctaText?: string;
  targetUrl?: string;
  bannerUrl?: string;
}

const PLACEMENTS: {
  id: PlacementPreviewKey;
  label: string;
  priceTag: string;
  whereText: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'sidebar',
    label: 'Right Sidebar Card',
    priceTag: '$5 / 7 days',
    whereText: 'Right column next to Daily Feed, Categories, Alternatives & every Tool page',
    icon: LayoutGrid,
  },
  {
    id: 'featured',
    label: 'Feed Spotlight (Rank #3)',
    priceTag: '$10 / 7 days',
    whereText: 'Full-width highlighted row directly below Rank #3 on the Daily Feed',
    icon: Megaphone,
  },
  {
    id: 'floating',
    label: 'Floating 15s Corner Ad',
    priceTag: '$10 / 1 Month',
    whereText: 'Bottom-right sticky card rotating every 15s for 30 days across all desktop pages',
    icon: Sparkles,
  },
  {
    id: 'subpage',
    label: 'Stacks, Alternatives & Tool Pages',
    priceTag: '$5 / 7 days',
    whereText: 'Shown inside /alternatives, /categories, /stacks & /p/:slug tool pages',
    icon: Layers,
  },
];

function extractDomain(rawUrl?: string): string {
  if (!rawUrl) return '';
  try {
    const normalized = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    return new URL(normalized).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/**
 * Interactive visual preview + mini dashboard map showing advertisers
 * the exact positions where their ad appears across AIRABoost.
 */
export const AdPlacementShowcase: React.FC<AdPlacementShowcaseProps> = ({
  selectedSpot,
  onSelectSpot,
  brandName = '',
  headline = '',
  ctaText = '',
  targetUrl = '',
  bannerUrl = '',
}) => {
  const [internalTab, setInternalTab] = useState<PlacementPreviewKey>(selectedSpot || 'sidebar');

  useEffect(() => {
    if (selectedSpot) {
      setInternalTab(selectedSpot);
    }
  }, [selectedSpot]);

  const activeTab: PlacementPreviewKey = internalTab;

  const handleSelectTab = (key: PlacementPreviewKey) => {
    setInternalTab(key);
    onSelectSpot?.(key);
  };

  const previewBrand = brandName.trim() || 'Your AI Brand';
  const previewHeadline =
    headline.trim() || 'Ship faster with automated AI workflows built for teams.';
  const previewCta = ctaText.trim() || 'Try now';
  const domain = extractDomain(targetUrl);
  const faviconUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
    : '';
  const activeMeta = PLACEMENTS.find((p) => p.id === activeTab) || PLACEMENTS[0];

  return (
    <section
      aria-label="Where your ad appears preview"
      className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-4 shadow-2xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] flex items-center justify-center shrink-0">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-[14.5px] font-bold text-ink leading-tight">
              Where your ad will appear (Live Placement Map)
            </h2>
            <p className="text-[11.5px] text-muted">
              Click any placement below to preview exactly where users see your ad on the dashboard.
            </p>
          </div>
        </div>
        <span className="inline-flex self-start sm:self-auto items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold text-[#161616]">
          Interactive Preview
        </span>
      </div>

      {/* Placement Selector Pills */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {PLACEMENTS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              className={`rounded-xl border p-2.5 text-left transition-all flex flex-col justify-between gap-1.5 ${
                isActive
                  ? 'border-[#0367FC] bg-[#ebf3ff]/75 dark:bg-[#0c1e3a]/80 shadow-2xs'
                  : 'border-line bg-sunk/40 hover:border-line-strong'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 w-full">
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive ? 'text-[#0367FC] dark:text-[#66a3ff]' : 'text-muted'
                  }`}
                />
                <span
                  className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold ${
                    isActive
                      ? 'bg-[#0367FC] text-white'
                      : 'bg-surface border border-line text-muted'
                  }`}
                >
                  {item.priceTag}
                </span>
              </div>
              <div className="text-[12px] font-semibold text-ink leading-tight">
                {item.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Split View: Mini Dashboard Location Map + Real Ad Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Mini AIRABoost Dashboard Wireframe */}
        <div className="lg:col-span-7 rounded-xl border border-line bg-sunk/60 p-3.5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] text-muted">
            <span className="font-semibold text-ink">Dashboard Location Map</span>
            <span className="truncate max-w-[260px]">{activeMeta.whereText}</span>
          </div>

          <div className="relative rounded-xl border border-line bg-surface p-2.5 shadow-2xs overflow-hidden">
            {/* Mini Top Browser Bar */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-line">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-line-strong" />
                <span className="w-2 h-2 rounded-full bg-line-strong" />
                <span className="text-[10px] font-bold text-ink ml-1">AIRABoost</span>
              </div>
              <span className="text-[9.5px] text-muted font-mono">
                {activeTab === 'subpage' ? '/stacks · /alternatives · /p/tool' : '/ (Daily Feed)'}
              </span>
            </div>

            {/* 3-Column Mini Shell */}
            <div className="grid grid-cols-12 gap-2 min-h-[192px]">
              {/* Col 1: Left Nav */}
              <div className="col-span-2 hidden sm:flex flex-col gap-1.5 border-r border-line pr-2">
                <div className="h-2.5 rounded bg-sunk w-full" />
                <div className="h-2 rounded bg-[#0367FC]/20 w-4/5" />
                <div className="h-2 rounded bg-sunk w-full" />
                <div className="h-2 rounded bg-sunk w-3/4" />
                <div className="h-2 rounded bg-sunk w-5/6" />
              </div>

              {/* Col 2: Center Content */}
              <div className="col-span-12 sm:col-span-6 space-y-1.5">
                {/* Mini Hero */}
                <div className="rounded-lg bg-[#161616] px-2.5 py-2 text-white">
                  <div className="text-[9px] font-bold text-[#D2F801]">
                    {activeTab === 'subpage' ? 'SUB-PAGE HEADER' : 'DAILY FEED HERO'}
                  </div>
                  <div className="h-1.5 w-2/3 rounded bg-white/25 mt-1" />
                </div>

                {/* Sub-page Banner Highlight */}
                {activeTab === 'subpage' ? (
                  <div className="rounded-lg border-2 border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2.5 py-2 flex items-center justify-between gap-2 animate-ad-fade">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[9.5px] font-bold text-ink truncate">
                          {previewBrand}
                        </span>
                        <span className="rounded bg-[#D2F801] px-1 text-[7.5px] font-bold text-[#161616]">
                          SPONSORED
                        </span>
                      </div>
                      <div className="text-[8.5px] text-muted truncate">{previewHeadline}</div>
                    </div>
                    <span className="rounded bg-[#0367FC] px-1.5 py-0.5 text-[8px] font-bold text-white shrink-0">
                      {previewCta}
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Mini Tool Rows #1 - #3 */}
                    {[1, 2, 3].map((rank) => (
                      <div
                        key={rank}
                        className="rounded-md border border-line bg-sunk/40 px-2 py-1 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-[8.5px] font-bold text-muted">#{rank}</span>
                          <div className="w-3 h-3 rounded bg-line-strong" />
                          <div className="h-1.5 w-16 rounded bg-line-strong" />
                        </div>
                        <div className="h-3 w-5 rounded bg-sunk border border-line" />
                      </div>
                    ))}
                  </>
                )}

                {/* Rank #3 Featured Spotlight Highlight */}
                {activeTab === 'featured' ? (
                  <div className="rounded-lg border-2 border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2.5 py-2 flex items-center justify-between gap-2 animate-ad-fade shadow-xs">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[9.5px] font-bold text-ink truncate">
                          {previewBrand}
                        </span>
                        <span className="rounded bg-[#D2F801] px-1 text-[7.5px] font-bold text-[#161616]">
                          SPOTLIGHT · $10
                        </span>
                      </div>
                      <div className="text-[8.5px] text-muted truncate">{previewHeadline}</div>
                    </div>
                    <span className="rounded bg-[#0367FC] px-1.5 py-0.5 text-[8px] font-bold text-white shrink-0">
                      {previewCta}
                    </span>
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-line px-2 py-1 flex items-center justify-between text-[8.5px] text-faint">
                    <span>Rank #3 Spotlight Ad Slot</span>
                    <span>$10</span>
                  </div>
                )}

                <div className="rounded-md border border-line bg-sunk/40 px-2 py-1 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8.5px] font-bold text-muted">#4</span>
                    <div className="w-3 h-3 rounded bg-line-strong" />
                    <div className="h-1.5 w-14 rounded bg-line-strong" />
                  </div>
                  <div className="h-3 w-5 rounded bg-sunk border border-line" />
                </div>
              </div>

              {/* Col 3: Right Sidebar */}
              <div className="col-span-12 sm:col-span-4 border-t sm:border-t-0 sm:border-l border-line pt-2 sm:pt-0 sm:pl-2 flex flex-col justify-between gap-2 relative">
                <div
                  className={`rounded-lg p-2 space-y-1.5 transition-all ${
                    activeTab === 'sidebar'
                      ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/80 dark:bg-[#0c1e3a] shadow-xs animate-ad-fade'
                      : 'border border-line bg-sunk/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-bold text-ink truncate">
                      {activeTab === 'sidebar' ? previewBrand : 'Sidebar Spot 1–4'}
                    </span>
                    <span
                      className={`rounded px-1 text-[7.5px] font-bold ${
                        activeTab === 'sidebar'
                          ? 'bg-[#D2F801] text-[#161616]'
                          : 'bg-surface border border-line text-muted'
                      }`}
                    >
                      $5
                    </span>
                  </div>
                  <div className="rounded bg-gradient-to-br from-[#161616] to-[#0367FC] h-10 p-1.5 flex items-end">
                    <span className="text-[8px] font-bold text-white truncate">
                      {activeTab === 'sidebar' ? previewBrand : '16:9 Ad Card'}
                    </span>
                  </div>
                  <div className="text-[8px] text-muted truncate">
                    {activeTab === 'sidebar' ? previewHeadline : 'Beside every page'}
                  </div>
                </div>

                {/* Floating 15s Corner Ad Highlight */}
                <div
                  className={`rounded-lg p-1.5 transition-all ${
                    activeTab === 'floating'
                      ? 'border-2 border-[#0367FC] bg-surface shadow-md animate-ad-fade'
                      : 'border border-dashed border-line bg-surface/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] font-bold text-ink truncate">
                      {activeTab === 'floating' ? previewBrand : 'Floating Corner Ad'}
                    </span>
                    <span className="rounded bg-[#D2F801] px-1 text-[7px] font-bold text-[#161616]">
                      Ad · 15s
                    </span>
                  </div>
                  <div className="text-[7.5px] text-muted truncate mt-0.5">
                    {activeTab === 'floating' ? previewHeadline : 'Bottom-right sticky widget'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actual Real-Scale Preview Card */}
        <div className="lg:col-span-5 rounded-xl border border-line bg-sunk/60 p-3.5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted">
            <span>Actual Card Preview</span>
            <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[9.5px] font-bold text-[#161616]">
              {activeMeta.label}
            </span>
          </div>

          {activeTab === 'floating' ? (
            <div className="flex-1 flex items-center justify-center py-2">
              <div className="w-full max-w-[274px] relative rounded-2xl border border-line bg-surface p-1 shadow-md">
                <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-semibold leading-none text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2F801]" />
                  Ad
                </span>
                <div className="relative overflow-hidden rounded-xl border border-line/80 bg-surface p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {faviconUrl ? (
                        <img
                          src={faviconUrl}
                          alt=""
                          className="w-6 h-6 rounded-md border border-line bg-white object-contain p-0.5 shrink-0"
                        />
                      ) : (
                        <div className="w-6 h-6 rounded-md bg-[#0367FC] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                          {previewBrand.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <span className="text-[13.5px] font-bold text-ink truncate">
                        {previewBrand}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-faint shrink-0" />
                  </div>
                  <p className="text-[12px] text-muted leading-relaxed line-clamp-3">
                    {previewHeadline}
                  </p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#0367FC]">{previewCta}</span>
                    <span className="text-faint">2/30 day · $10/mo</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0367FC]/75" />
                </div>
              </div>
            </div>
          ) : activeTab === 'featured' || activeTab === 'subpage' ? (
            <div className="flex-1 flex items-center">
              <div className="w-full rounded-xl border border-[#0367FC]/35 bg-[#ebf3ff]/65 dark:bg-[#0c1e3a]/75 p-4 space-y-3 shadow-2xs">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0367FC] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {previewBrand.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[14px] font-bold text-ink truncate">
                        {previewBrand}
                      </span>
                      <span className="rounded bg-[#D2F801] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#161616]">
                        {activeTab === 'featured' ? 'SPONSORED' : 'SPONSORED COMMUNITY'}
                      </span>
                      <span className="rounded bg-surface border border-line px-1.5 py-0.5 text-[9px] font-bold text-ink tabular-nums">
                        2/7 day
                      </span>
                    </div>
                    <p className="text-[12px] text-ink-soft mt-1 leading-snug">
                      {previewHeadline}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-muted">
                    {activeTab === 'featured'
                      ? 'Shown below Rank #3 on Daily Feed'
                      : 'Shown on /alternatives, /stacks & /p/:slug'}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0367FC] text-white px-3 py-1.5 text-[11.5px] font-semibold shrink-0">
                    <span>{previewCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-surface p-3.5 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                {brandName.trim() ? (
                  <div className="w-8 h-8 rounded-lg bg-[#0367FC] text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {previewBrand.charAt(0).toUpperCase()}
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-[#0367FC] text-white flex items-center justify-center shrink-0">
                    <AiraBoostLogo size={28} />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] font-semibold text-ink truncate">
                    {previewBrand}
                  </div>
                  <div className="text-[10.5px] text-muted truncate">
                    Sponsored &middot; 2/7 day
                  </div>
                </div>
              </div>

              {bannerUrl.trim() ? (
                <div className="rounded-lg overflow-hidden border border-line aspect-video bg-sunk">
                  <img
                    src={bannerUrl}
                    alt={previewBrand}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-lg border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] aspect-video p-3 flex flex-col justify-between text-white">
                  <span className="inline-flex self-start rounded-full bg-[#D2F801] px-2 py-0.5 text-[8.5px] font-bold uppercase text-[#161616]">
                    SPONSORED AD
                  </span>
                  <div>
                    <div className="text-[12.5px] font-bold leading-snug">{previewBrand}</div>
                    <div className="text-[10px] text-white/80 mt-0.5">
                      Sidebar slot &middot; $5 / 7 days
                    </div>
                  </div>
                </div>
              )}

              <p className="text-[12px] text-ink-soft leading-snug line-clamp-2">
                {previewHeadline}
              </p>

              <span className="inline-flex items-center gap-1 rounded-lg bg-[#0367FC] text-white px-3 py-1.5 text-[11.5px] font-semibold">
                <span>{previewCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          )}

          <div className="text-[11px] text-muted leading-snug">
            <strong className="text-ink">Location:</strong> {activeMeta.whereText}
          </div>
        </div>
      </div>
    </section>
  );
};
