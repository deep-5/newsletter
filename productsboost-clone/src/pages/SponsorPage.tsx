import React, { useState } from 'react';
import {
  CheckCircle2,
  Megaphone,
  LayoutGrid,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Check,
} from 'lucide-react';
import { BookedAd, RoutePath } from '../types';

interface SponsorPageProps {
  onNavigate: (route: RoutePath) => void;
  onBookAd?: (ad: BookedAd) => void;
}

export const SponsorPage: React.FC<SponsorPageProps> = ({ onNavigate, onBookAd }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [spot, setSpot] = useState<'featured' | 'sidebar'>('featured');
  const [selectedWeek, setSelectedWeek] = useState('Week 50 · Dec 7 – Dec 13');
  const [brandName, setBrandName] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [headline, setHeadline] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [ctaText, setCtaText] = useState('Try now');
  const [submitted, setSubmitted] = useState(false);

  const price = spot === 'featured' ? '$29' : '$9';

  const weeks = [
    'Week 49 · Nov 30 – Dec 6 (Current)',
    'Week 50 · Dec 7 – Dec 13',
    'Week 51 · Dec 14 – Dec 20',
    'Week 52 · Dec 21 – Dec 27',
  ];

  return (
    <div className="px-4 sm:px-6 py-7 space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-[24px] font-bold tracking-tight text-ink">Sponsor a week</h1>
        <p className="text-[13px] text-muted mt-1">
          Your ad runs Monday to Sunday and every visitor sees it. You pay once, no subscription.
        </p>
      </div>

      {/* 4-Step Progress Indicator */}
      <div className="flex items-center gap-2 sm:gap-3 text-[12px] overflow-x-auto pb-1">
        {[
          { num: 1, label: 'Spot' },
          { num: 2, label: 'Week' },
          { num: 3, label: 'Link' },
          { num: 4, label: 'Your ad' },
        ].map((item, idx) => {
          const active = step === item.num;
          const done = step > item.num || submitted;
          return (
            <React.Fragment key={item.num}>
              <button
                type="button"
                onClick={() => !submitted && setStep(item.num as 1 | 2 | 3 | 4)}
                className="flex items-center gap-1.5 shrink-0"
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center border ${
                    active || done
                      ? 'bg-ink text-paper border-ink'
                      : 'border-line-strong text-muted bg-surface'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : item.num}
                </span>
                <span className={active ? 'font-semibold text-ink' : 'text-muted'}>
                  {item.label}
                </span>
              </button>
              {idx < 3 && <div className="h-px w-6 sm:w-10 bg-line shrink-0" />}
            </React.Fragment>
          );
        })}
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#eef8f2] dark:bg-[#0f1f16] text-[#11704b] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-[18px] font-bold text-ink">Sponsorship reserved!</h2>
          <p className="text-[13px] text-muted max-w-md mx-auto">
            Your <strong className="text-ink">{spot === 'featured' ? 'Featured spot' : 'Right sidebar ad'}</strong> for{' '}
            <strong className="text-ink">{selectedWeek}</strong> ({price}) is queued for preview.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="rounded-lg bg-ink text-paper px-4 py-2 text-[12.5px] font-semibold"
            >
              Back to launch board
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="rounded-lg border border-line px-4 py-2 text-[12.5px] font-medium text-ink"
            >
              Book another spot
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* STEP 1: Pick a spot */}
          {step === 1 && (
            <div className="space-y-3">
              <div className="text-[13px] font-semibold text-ink">Pick a spot</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Featured spot */}
                <div
                  onClick={() => setSpot('featured')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'featured'
                      ? 'border-2 border-ink bg-gold-wash/40 dark:bg-gold-wash/70 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                            1
                          </span>
                          <span className="text-[15px] font-bold text-ink">Featured spot</span>
                          <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[10px] font-semibold text-[#7d5400] dark:text-[#fde68a]">
                            Best reach
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          The one big ad on the launch board.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-lg border border-gold/40 bg-surface flex items-center justify-center">
                        <Megaphone className="w-4 h-4 text-gold" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-bold text-ink leading-none">$29</span>
                      <span className="text-[12px] text-muted">per week</span>
                    </div>
                    <div className="mt-1.5 text-[11.5px] font-medium text-ink">
                      • 1 of 1 open this week
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Banner right under the top 3',
                        'Shown on desktop and mobile',
                        "Only one brand per week, so it's all yours",
                        'Your logo, name, headline and button',
                        'Runs Monday to Sunday',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSpot('featured');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-full bg-ink text-paper text-[12.5px] font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span>Choose Featured · $29</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 2. Right sidebar ad */}
                <div
                  onClick={() => setSpot('sidebar')}
                  className={`rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between space-y-5 ${
                    spot === 'sidebar'
                      ? 'border-2 border-ink bg-sunk/40 shadow-sm'
                      : 'border border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                            2
                          </span>
                          <span className="text-[15px] font-bold text-ink">Right sidebar ad</span>
                          <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-medium text-muted">
                            4 slots
                          </span>
                        </div>
                        <p className="text-[12px] text-muted mt-1">
                          A card beside every page of the site.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-lg border border-line bg-sunk flex items-center justify-center">
                        <LayoutGrid className="w-4 h-4 text-ink-soft" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[32px] font-bold text-ink leading-none">$9</span>
                      <span className="text-[12px] text-muted">per week</span>
                    </div>
                    <div className="mt-1.5 text-[11.5px] font-medium text-ink">
                      • 3 of 4 open this week
                    </div>

                    <ul className="mt-4 space-y-2 text-[12px] text-ink-soft">
                      {[
                        'Card in the right sidebar on every page',
                        'Under the board on smaller screens',
                        'Each brand gets its own card',
                        'Your logo, name, headline and button',
                        'Runs Monday to Sunday',
                      ].map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-muted shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSpot('sidebar');
                      setStep(2);
                    }}
                    className="w-full h-10 rounded-full border border-line bg-surface hover:bg-sunk text-ink text-[12.5px] font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span>Choose Sidebar · $9</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Pick week */}
          {step === 2 && (
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
              <div className="text-[14px] font-semibold text-ink">Select your launch week</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {weeks.map((wk) => (
                  <button
                    key={wk}
                    type="button"
                    onClick={() => setSelectedWeek(wk)}
                    className={`rounded-xl border p-3.5 text-left flex items-center justify-between transition-colors ${
                      selectedWeek === wk
                        ? 'border-ink bg-sunk font-semibold text-ink'
                        : 'border-line hover:border-line-strong text-ink-soft'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[12.5px]">
                      <Calendar className="w-4 h-4 text-muted" />
                      {wk}
                    </span>
                    <span className="text-[11px] text-[#11704b] font-semibold">Open</span>
                  </button>
                ))}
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
                  className="rounded-lg bg-ink text-paper px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Link */}
          {step === 3 && (
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
              <div className="text-[14px] font-semibold text-ink">Destination URL</div>
              <div>
                <label className="block text-[12px] text-muted mb-1.5">Product / landing page URL</label>
                <input
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://yourproduct.com"
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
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
                  className="rounded-lg bg-ink text-paper px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Ad details */}
          {step === 4 && (
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
              <div className="text-[14px] font-semibold text-ink">Your ad creative</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] text-muted mb-1">Brand name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Acme AI"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-muted mb-1">Button text</label>
                  <input
                    type="text"
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12px] text-muted mb-1">Short headline (max 90 chars)</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Ship production SaaS dashboards 10x faster."
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
                />
              </div>

              {spot === 'sidebar' && (
                <div>
                  <label className="block text-[12px] text-muted mb-1">
                    Banner Image URL (optional, 16:9)
                  </label>
                  <input
                    type="url"
                    value={bannerUrl}
                    onChange={(e) => setBannerUrl(e.target.value)}
                    placeholder="https://yourproduct.com/banner.png"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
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
                      weekLabel: selectedWeek,
                      bannerUrl: bannerUrl.trim() || undefined,
                    });
                    setSubmitted(true);
                  }}
                  className="rounded-full bg-ink text-paper px-5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                >
                  Reserve {spot === 'featured' ? 'Featured' : 'Sidebar'} · {price}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
