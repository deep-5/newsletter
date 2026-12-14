import React, { useState } from 'react';
import {
  CheckCircle2,
  Megaphone,
  LayoutGrid,
  Layers,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { AdSpotType, BookedAd, RoutePath } from '../types';
import { AiraBoostLogo } from '../components/Icons';
import { AdPlacementShowcase } from '../components/AdPlacementShowcase';
import { getTodayDateIST } from '../utils/adSchedule';

interface SponsorPageProps {
  onNavigate: (route: RoutePath) => void;
  onBookAd?: (ad: BookedAd) => void;
  openSidebarSlots?: number;
  userEmail?: string | null;
  featuredPriceUsd?: number;
  sidebarPriceUsd?: number;
  floatingPriceUsd?: number;
  subpagePriceUsd?: number;
}

export const SponsorPage: React.FC<SponsorPageProps> = ({
  onNavigate,
  onBookAd,
  openSidebarSlots = 3,
  userEmail = null,
  featuredPriceUsd = 10,
  sidebarPriceUsd = 5,
  floatingPriceUsd = 10,
  subpagePriceUsd = 5,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [spot, setSpot] = useState<AdSpotType>('sidebar');
  const [selectedWindow, setSelectedWindow] = useState('Starting Today · 7 Days');
  const [brandName, setBrandName] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [ownerEmail, setOwnerEmail] = useState(userEmail || '');
  const [headline, setHeadline] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [ctaText, setCtaText] = useState('Try now');
  const [submitted, setSubmitted] = useState(false);

  const spotMeta: Record<
    AdSpotType,
    { label: string; priceUsd: number; durationLabel: string; previewTag: string }
  > = {
    sidebar: {
      label: 'Right Sidebar Card',
      priceUsd: sidebarPriceUsd,
      durationLabel: '7 days',
      previewTag: 'Sidebar Card · $5',
    },
    featured: {
      label: 'Feed Spotlight Banner',
      priceUsd: featuredPriceUsd,
      durationLabel: '7 days',
      previewTag: 'Feed Spot · $10',
    },
    floating: {
      label: 'Floating 15s Corner Ad',
      priceUsd: floatingPriceUsd,
      durationLabel: '30 days (1 Month)',
      previewTag: '15s Corner Ad · $10/mo',
    },
    subpage: {
      label: 'Sub-Pages Inline Banner',
      priceUsd: subpagePriceUsd,
      durationLabel: '7 days',
      previewTag: 'Sub-Pages · $5',
    },
  };

  const activeSpotMeta = spotMeta[spot];
  const price = `$${activeSpotMeta.priceUsd}`;

  const windows =
    spot === 'floating'
      ? [
          'Starting Today · 30 Days (1 Month)',
          'Starting Tomorrow · 30 Days (1 Month)',
          '1st of Next Month · 30 Days (1 Month)',
          'Custom 30-Day Window',
        ]
      : [
          'Starting Today · 7 Days',
          'Starting Tomorrow · 7 Days',
          'Next Monday · 7 Days',
          'Custom 7-Day Window',
        ];

  const handleChooseSpot = (nextSpot: AdSpotType) => {
    setSpot(nextSpot);
    setSelectedWindow(
      nextSpot === 'floating'
        ? 'Starting Today · 30 Days (1 Month)'
        : 'Starting Today · 7 Days'
    );
  };

  const previewBrand = brandName.trim() || 'Your AI Brand';
  const previewHeadline =
    headline.trim() || 'Discover how builders ship faster with our AI toolkit.';
  const previewCta = ctaText.trim() || 'Try now';

  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      {/* Brand Charcoal + Vibrant Blue Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-6 sm:p-7 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.8) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
            <Sparkles className="w-3 h-3" />
            ADVERTISE ON AIRABOOST
          </span>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight leading-tight">
            Put your AI tool in front of daily visitors
          </h1>
          <p className="text-[13px] text-white/75 max-w-xl leading-relaxed">
            Book transparent fixed-duration sponsorships across our directory &amp; tool pages — 7-day Feed &amp; Sidebar placements or 30-day (1 Month) 15s corner rotation.
          </p>
        </div>
      </section>

      {/* Segmented 4-Step Progress Bar */}
      <div className="rounded-xl bg-sunk p-1.5 border border-line grid grid-cols-4 gap-1">
        {[
          { num: 1, label: 'Spot' },
          { num: 2, label: 'Window' },
          { num: 3, label: 'URL' },
          { num: 4, label: 'Preview' },
        ].map((item) => {
          const active = step === item.num;
          const done = step > item.num || submitted;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => !submitted && setStep(item.num as 1 | 2 | 3 | 4)}
              className={`rounded-lg px-2 sm:px-3 py-2 text-[11.5px] sm:text-[12px] font-medium flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                active
                  ? 'bg-[#0367FC] text-white font-semibold shadow-2xs'
                  : done
                    ? 'bg-surface text-ink border border-line'
                    : 'text-muted hover:text-ink'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                  active || done
                    ? 'bg-[#D2F801] text-[#161616]'
                    : 'bg-line text-muted'
                }`}
              >
                {done ? <Check className="w-2.5 h-2.5" /> : item.num}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-[#0367FC]/30 bg-[#ebf3ff]/60 dark:bg-[#0c1e3a]/70 p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0367FC] text-white mx-auto flex items-center justify-center shadow-xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-[19px] font-bold text-ink">Ad booking submitted for approval!</h2>
          <p className="text-[13px] text-muted max-w-md mx-auto">
            Your <strong className="text-ink">{activeSpotMeta.label}</strong> ({selectedWindow} &middot; {price}) has been sent to the Admin Dashboard approval queue and will go live as soon as approved.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 py-2 text-[12.5px] font-semibold transition-colors"
            >
              View live on directory
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="rounded-xl border border-line bg-surface px-4 py-2 text-[12.5px] font-medium text-ink"
            >
              Book another spot
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* STEP 1: Choose Placement (All 4 Placements) */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-[13px] font-semibold text-ink">Choose your ad placement</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Right Sidebar Card ($5 / 7 days) */}
                <div
                  onClick={() => handleChooseSpot('sidebar')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'sidebar'
                      ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/55 dark:bg-[#0c1e3a]/70 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[15px] font-bold text-ink">Right Sidebar Ad</span>
                          <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                            {openSidebarSlots} of 4 Open Slots
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          Dedicated card beside every page &amp; tool listing.
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-[#0367FC] text-white flex items-center justify-center shrink-0">
                        <LayoutGrid className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-extrabold text-ink leading-none">
                        ${sidebarPriceUsd}
                      </span>
                      <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Visible on homepage, categories & tool pages',
                        'Rich 16:9 banner card + custom CTA button',
                        'Each sponsor gets its own dedicated card',
                        'One-time payment, zero subscriptions',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff] shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleChooseSpot('sidebar');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Book Sidebar &middot; ${sidebarPriceUsd} (7 Days)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 2. Feed Spotlight Banner ($10 / 7 days) */}
                <div
                  onClick={() => handleChooseSpot('featured')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'featured'
                      ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/55 dark:bg-[#0c1e3a]/70 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[15px] font-bold text-ink">Feed Spotlight Banner</span>
                          <span className="rounded-full bg-[#161616] dark:bg-white px-2 py-0.5 text-[10px] font-bold text-[#D2F801] dark:text-[#161616]">
                            Exclusive 1/1
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          Full-width banner directly under the top 3 daily tools.
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-[#161616] dark:bg-white text-white dark:text-[#161616] flex items-center justify-center shrink-0">
                        <Megaphone className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-extrabold text-ink leading-none">
                        ${featuredPriceUsd}
                      </span>
                      <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Prime full-width row under rank #3 on the feed',
                        'Shown on desktop & mobile viewports',
                        'Exclusive single-brand spotlight slot',
                        'Custom logo, headline & call-to-action button',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff] shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleChooseSpot('featured');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-xl bg-[#161616] dark:bg-white text-white dark:text-[#161616] text-[12.5px] font-semibold hover:opacity-90 flex items-center justify-center gap-1.5 transition-opacity"
                  >
                    <span>Book Spotlight &middot; ${featuredPriceUsd} (7 Days)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 3. Floating 15s Corner Ad ($10 / 1 Month) */}
                <div
                  onClick={() => handleChooseSpot('floating')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'floating'
                      ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/55 dark:bg-[#0c1e3a]/70 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[15px] font-bold text-ink">Floating 15s Corner Ad</span>
                          <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                            1 Month · 15s Loop
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          Sticky bottom-right widget rotating every 15 seconds across pages.
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-[#0367FC] text-white flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-extrabold text-ink leading-none">
                        ${floatingPriceUsd}
                      </span>
                      <span className="text-[12px] text-muted">/ 30 days (1 Month)</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Runs for a full 30 days (1 Month) non-stop',
                        'Rotates every 15s in the bottom-right corner',
                        'Visible on Home, Alternatives, Categories & Stacks',
                        'Official favicon, headline & direct outbound link',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff] shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleChooseSpot('floating');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Book 15s Corner Ad &middot; ${floatingPriceUsd} (1 Month)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 4. Sub-Pages Inline Banner ($5 / 7 days) */}
                <div
                  onClick={() => handleChooseSpot('subpage')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'subpage'
                      ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/55 dark:bg-[#0c1e3a]/70 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[15px] font-bold text-ink">Sub-Pages Inline Banner</span>
                          <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-semibold text-ink">
                            4 Sub-Pages
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          Inline banner on Alternatives, Categories, AI Stacks &amp; Tool pages.
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] flex items-center justify-center shrink-0">
                        <Layers className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-extrabold text-ink leading-none">
                        ${subpagePriceUsd}
                      </span>
                      <span className="text-[12px] text-muted">/ 7 days (1 Week)</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Shown on /alternatives, /categories, /stacks & /p/:slug',
                        'High-intent developer & buyer traffic',
                        'Clean horizontal card with brand badge & CTA',
                        'Budget-friendly $5 one-time 7-day run',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff] shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleChooseSpot('subpage');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-xl border border-line bg-surface hover:border-[#0367FC] text-ink text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Book Sub-Pages &middot; ${subpagePriceUsd} (7 Days)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Placement Map Preview so advertisers immediately see where ads run */}
              <AdPlacementShowcase
                selectedSpot={spot}
                onSelectSpot={handleChooseSpot}
                brandName={brandName}
                headline={headline}
                ctaText={ctaText}
                targetUrl={targetUrl}
                bannerUrl={bannerUrl}
              />
            </div>
          )}

          {/* STEP 2: Pick Run Window */}
          {step === 2 && (
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
              <div className="text-[14px] font-bold text-ink">
                Select {spot === 'floating' ? '30-day (1 Month)' : '7-day'} start window
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {windows.map((wk) => {
                  const selected = selectedWindow === wk;
                  return (
                    <button
                      key={wk}
                      type="button"
                      onClick={() => setSelectedWindow(wk)}
                      className={`rounded-xl border p-3.5 text-left flex items-center justify-between transition-colors ${
                        selected
                          ? 'border-[#0367FC] bg-[#ebf3ff]/70 dark:bg-[#0c1e3a] font-semibold text-ink'
                          : 'border-line hover:border-line-strong text-ink-soft'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-[12.5px]">
                        <Calendar className="w-4 h-4 text-[#0367FC]" />
                        {wk}
                      </span>
                      <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                        Open
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Link */}
          {step === 3 && (
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
              <div className="text-[14px] font-bold text-ink">Destination URL &amp; Contact</div>
              <div>
                <label className="block text-[12px] text-muted mb-1.5">
                  Product or landing page URL
                </label>
                <input
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://yourproduct.com"
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                />
              </div>
              <div>
                <label className="block text-[12px] text-muted mb-1.5">
                  Billing / Sponsor contact email
                </label>
                <input
                  type="email"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  placeholder="founder@yourproduct.com"
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                />
              </div>
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Creative + Live Multi-Placement Preview */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-4">
                <div className="text-[14px] font-bold text-ink">Customize your ad creative</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] text-muted mb-1">Brand name</label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="Acme AI"
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-muted mb-1">CTA button label</label>
                    <input
                      type="text"
                      value={ctaText}
                      onChange={(e) => setCtaText(e.target.value)}
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] text-muted mb-1">
                    Short headline (max 90 chars)
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="Ship production AI workflows 10x faster."
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                  />
                </div>

                {spot === 'sidebar' && (
                  <div>
                    <label className="block text-[12px] text-muted mb-1">
                      Optional banner image URL (16:9)
                    </label>
                    <input
                      type="url"
                      value={bannerUrl}
                      onChange={(e) => setBannerUrl(e.target.value)}
                      placeholder="https://yourproduct.com/banner.png"
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                  </div>
                )}

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onBookAd?.({
                        id: `ad-${Date.now()}`,
                        spot,
                        brandName: brandName.trim() || 'Featured Brand',
                        headline: headline.trim() || 'Discover our latest AI launch',
                        url: targetUrl.trim() || 'https://airaboost.vercel.app',
                        ctaText: ctaText.trim() || 'Try now',
                        weekLabel: selectedWindow,
                        startDate: getTodayDateIST(),
                        durationDays: spot === 'floating' ? 30 : 7,
                        bannerUrl: bannerUrl.trim() || undefined,
                        ownerEmail: ownerEmail.trim() || userEmail || undefined,
                        status: 'pending',
                        createdAt: new Date().toISOString(),
                      });
                      setSubmitted(true);
                    }}
                    className="rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-5 py-2.5 text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    Reserve {activeSpotMeta.label} &middot; {price}
                  </button>
                </div>
              </div>

              {/* Real-time Live Ad Preview */}
              <div className="lg:col-span-5 rounded-2xl border border-line bg-sunk/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted">
                  <span>Live Preview</span>
                  <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[9.5px] font-bold text-[#161616]">
                    {activeSpotMeta.previewTag}
                  </span>
                </div>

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
                      <div className="text-[10.5px] text-muted whitespace-nowrap truncate">
                        Sponsored &middot; {selectedWindow}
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
                    <div className="rounded-lg border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] aspect-video p-3.5 flex flex-col justify-between text-white">
                      <span className="inline-flex self-start rounded-full bg-[#D2F801] px-2 py-0.5 text-[9px] font-bold uppercase text-[#161616]">
                        SPONSORED
                      </span>
                      <div>
                        <div className="text-[13px] font-bold leading-snug">{previewBrand}</div>
                        <div className="text-[10.5px] text-white/80 mt-0.5">
                          {activeSpotMeta.label} &middot; {price} / {activeSpotMeta.durationLabel}
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-[12px] text-ink-soft leading-snug">{previewHeadline}</p>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0367FC] text-white px-3 py-1.5 text-[11.5px] font-semibold">
                    <span>{previewCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              </div>

              <AdPlacementShowcase
                selectedSpot={spot}
                onSelectSpot={handleChooseSpot}
                brandName={brandName}
                headline={headline}
                ctaText={ctaText}
                targetUrl={targetUrl}
                bannerUrl={bannerUrl}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};
