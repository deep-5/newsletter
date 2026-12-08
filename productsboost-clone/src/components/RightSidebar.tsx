import React, { useState } from 'react';
import { Megaphone, ArrowUpRight, Share2, Check, Crown, Trophy, Shuffle, Mail } from 'lucide-react';
import { BookedAd, RoutePath } from '../types';
import { HALL_OF_FAME_WEEKS } from '../data/mockData';
import { INITIAL_PROPRIETARY_TARGETS, TOTAL_PROPRIETARY_COUNT } from '../data/openAlternativesData';
import { ProductLogoTile, AiraBoostLogo } from './Icons';
import { getAdDayProgress } from '../utils/adSchedule';

interface RightSidebarProps {
  onNavigate: (route: RoutePath) => void;
  embedded?: boolean;
  sidebarAds?: BookedAd[];
  onSubscribeNewsletter?: (email: string, source?: string) => { ok: boolean; duplicate?: boolean };
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  onNavigate,
  embedded = false,
  sidebarAds = [],
  onSubscribeNewsletter,
}) => {
  const [sharedCopied, setSharedCopied] = useState(false);
  const [subEmail, setSubEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'subscribed' | 'duplicate'>('idle');
  const lastWeek = HALL_OF_FAME_WEEKS[0];
  const first = lastWeek?.winners?.[0];
  const second = lastWeek?.winners?.[1];
  const third = lastWeek?.winners?.[2];

  const handleShareWinners = () => {
    if (!lastWeek || !first || !second || !third) return;
    const text = `Last week's top launches on AIRABoost (${lastWeek.dateRange}): #1 ${first.name} (${first.votes} votes), #2 ${second.name}, #3 ${third.name}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2000);
  };

  return (
    <aside
      className={
        embedded
          ? 'w-full mt-6 lg:hidden'
          : 'hidden lg:block w-[300px] shrink-0 dot-border-l'
      }
    >
      <div className={embedded ? 'space-y-4' : 'px-4 pt-3 pb-8 space-y-4'}>
      {/* Advertise Top Header */}
      <div className="flex items-center justify-between px-0.5 pt-1">
        <button
          type="button"
          onClick={() => onNavigate('/sponsor')}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink hover:opacity-80 transition-opacity"
        >
          <Megaphone className="w-3.5 h-3.5 text-muted" strokeWidth={1.9} />
          <span>Advertise</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/pricing')}
          className="text-[11.5px] text-muted hover:text-ink transition-colors"
        >
          All prices
        </button>
      </div>

      {/* Booked Sidebar Ads (Top Sponsored Ad Cards) */}
      {sidebarAds.map((ad) => {
        const isInternalSpotlight = ad.id === 'default-airaboost-spotlight' || ad.url.startsWith('/');
        const href = ad.url.startsWith('http') || ad.url.startsWith('/') ? ad.url : `https://${ad.url}`;
        const progress = getAdDayProgress(ad);
        return (
          <div key={ad.id} className="rounded-xl dot-border bg-surface p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {isInternalSpotlight ? (
                  <AiraBoostLogo size={32} />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-ink text-paper flex items-center justify-center text-xs font-bold shrink-0">
                    {ad.brandName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-ink leading-tight truncate">
                    {ad.brandName}
                  </div>
                  <div className="text-[10.5px] text-muted leading-tight">Sponsored</div>
                </div>
              </div>
              <span
                title={`Running day ${progress.currentDay} of ${progress.totalDays}`}
                className="rounded-md bg-sunk border border-line px-1.5 py-0.5 text-[10px] font-bold text-ink tabular-nums shrink-0"
              >
                {progress.shortLabel}
              </span>
            </div>

            {isInternalSpotlight ? (
              <button
                type="button"
                onClick={() => onNavigate('/sponsor')}
                className="w-full block rounded-lg overflow-hidden border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] relative aspect-video text-left p-4 group"
              >
                <div className="flex flex-col justify-between h-full">
                  <span className="inline-flex self-start items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#161616]">
                    SPOTLIGHT AD
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-snug">
                      Feature your AI product here
                    </div>
                    <div className="text-[10.5px] text-white/80 mt-0.5">
                      Sidebar slot · $5 / 7 days
                    </div>
                  </div>
                </div>
              </button>
            ) : ad.bannerUrl ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg overflow-hidden border border-line bg-sunk aspect-video"
              >
                <img
                  src={ad.bannerUrl}
                  alt={ad.brandName}
                  className="w-full h-full object-cover"
                />
              </a>
            ) : (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block rounded-lg overflow-hidden border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] relative aspect-video text-left p-4 group"
              >
                <div className="flex flex-col justify-between h-full">
                  <span className="inline-flex self-start items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#161616]">
                    SPONSORED AD
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-snug">
                      {ad.brandName}
                    </div>
                    <div className="text-[10.5px] text-white/80 mt-0.5">
                      {ad.weekLabel}
                    </div>
                  </div>
                </div>
              </a>
            )}

            <p className="text-[12px] leading-[1.45] text-ink-soft">{ad.headline}</p>

            {isInternalSpotlight ? (
              <button
                type="button"
                onClick={() => onNavigate('/sponsor')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface hover:bg-sunk px-3 py-1.5 text-[12px] font-medium text-ink transition-colors"
              >
                <span>{ad.ctaText || 'Sponsor this spot'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </button>
            ) : (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface hover:bg-sunk px-3 py-1.5 text-[12px] font-medium text-ink transition-colors"
              >
                <span>{ad.ctaText || 'Try now'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </a>
            )}
          </div>
        );
      })}

      {/* Self-Serve Ad Card: Your ad here (styled with running ad banner + Book this spot CTA) */}
      <div className="rounded-xl dot-border bg-surface p-3.5 space-y-3">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#ebf3ff] dark:bg-[#0c1e3a] border border-[#0367FC]/25 flex items-center justify-center shrink-0">
            <Megaphone className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff]" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-ink leading-tight">
              Your ad here
            </div>
            <div className="text-[11px] text-muted leading-tight mt-0.5">
              Beside every daily tool &amp; page
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/sponsor')}
          className="w-full block rounded-lg overflow-hidden border border-[#0367FC]/35 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] relative aspect-video text-left p-4 group"
        >
          <div className="flex flex-col justify-between h-full">
            <span className="inline-flex self-start items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#161616]">
              YOUR AD HERE
            </span>
            <div>
              <div className="text-[13px] font-bold text-white leading-snug">
                Promote your product here
              </div>
              <div className="text-[10.5px] text-white/80 mt-0.5">
                7 days · $5 · Open spot
              </div>
            </div>
          </div>
        </button>

        <p className="text-[11.5px] leading-[1.45] text-muted">
          Seen by builders and early adopters next to every tool for 7 days. Each brand gets its own card.
        </p>

        {/* 2x2 Slot Grid */}
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          {[1, 2, 3, 4].map((num) => {
            const occupyingAd = sidebarAds[num - 1];
            const takenProgress = occupyingAd ? getAdDayProgress(occupyingAd) : null;
            return occupyingAd && takenProgress ? (
              <div
                key={num}
                className="rounded-lg bg-sunk px-2.5 py-1.5 flex items-center justify-between text-muted tabular-nums"
              >
                <span>Spot {num}</span>
                <span className="font-semibold text-ink-soft">{takenProgress.compactLabel}</span>
              </div>
            ) : (
              <button
                key={num}
                type="button"
                onClick={() => onNavigate('/sponsor')}
                className="rounded-lg border border-dashed border-line-strong hover:border-[#0367FC] px-2.5 py-1.5 flex items-center justify-between text-ink transition-colors"
              >
                <span className="font-medium">Spot {num}</span>
                <span className="flex items-center gap-1 text-[#0367FC] dark:text-[#66a3ff] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/25" />
                  Open
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <div className="text-[11.5px] text-muted">
            <span className="text-[15px] font-bold text-ink">$5</span> / 7 days
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor')}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white px-3 py-1.5 text-[12px] font-semibold transition-colors shadow-2xs"
          >
            <span>Book this spot</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Last Week's Best Podium or Popular Alternatives */}
      {lastWeek && first && second && third ? (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
              <Crown className="w-3.5 h-3.5 text-gold fill-gold" />
              <span>Last week&apos;s best</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/leaderboard')}
              className="text-[11.5px] text-muted hover:text-ink transition-colors"
            >
              {`${lastWeek.dateRange} >`}
            </button>
          </div>
          <div className="rounded-xl dot-border bg-surface p-2.5 space-y-2">
            {/* #1 Top Tool of the week */}
            <div
              onClick={() => onNavigate(`/p/${first.slug}`)}
              className="rounded-xl border border-[#0367FC]/30 bg-[#ebf3ff]/70 dark:bg-[#0c1e3a]/70 p-3 cursor-pointer hover:border-[#0367FC]/60 transition-colors space-y-2.5"
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="inline-flex items-center gap-1 font-bold tracking-wide text-[#0367FC] dark:text-[#66a3ff]">
                  <Trophy className="w-3 h-3" />
                  TOP TOOL OF THE WEEK
                </span>
                <span className="font-semibold text-[#0367FC] dark:text-[#66a3ff]">#1 Ranked</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="featured-frame">
                  <div className="featured-frame-inner">
                    <ProductLogoTile
                      name={first.name}
                      bg={first.logoBg}
                      fg={first.logoFg}
                      icon={first.logoIcon}
                      domain={first.domain}
                      size="sm"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-ink truncate">{first.name}</div>
                  <p className="text-[11px] text-muted line-clamp-2 leading-snug">
                    {first.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Trophy className="w-3 h-3 text-gold" />
                  Most upvoted
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-gold px-2 py-0.5 text-[11px] font-bold text-[#1a1200] tabular-nums">
                  ^ {first.votes}
                </span>
              </div>
            </div>

            {/* 2nd & 3rd Podium */}
            <div className="grid grid-cols-2 gap-2">
              {[second, third].map((item) => (
                <div
                  key={item.slug}
                  onClick={() => onNavigate(`/p/${item.slug}`)}
                  className="rounded-xl border border-line bg-surface hover:border-line-strong p-2.5 text-center cursor-pointer transition-colors relative"
                >
                  <span
                    className={`absolute top-2 left-2 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                      item.rank === 2
                        ? 'bg-silver-wash text-ink-soft border border-silver/40'
                        : 'bg-bronze-wash text-bronze border border-bronze/40'
                    }`}
                  >
                    {item.rank}
                  </span>

                  <div className="flex justify-center mt-1 mb-2">
                    <ProductLogoTile
                      name={item.name}
                      bg={item.logoBg}
                      fg={item.logoFg}
                      icon={item.logoIcon}
                      size="sm"
                    />
                  </div>

                  <div className="text-[9.5px] font-semibold uppercase tracking-wider text-muted">
                    {item.rank === 2 ? '2ND PLACE' : '3RD PLACE'}
                  </div>
                  <div className="text-[12px] font-semibold text-ink truncate mt-0.5">
                    {item.name}
                  </div>

                  <div className="mt-2 inline-flex items-center gap-1 rounded-md border border-line bg-sunk px-2 py-0.5 text-[11px] font-semibold text-ink tabular-nums">
                    ^ {item.votes}
                  </div>
                </div>
              ))}
            </div>

            {/* Share winners */}
            <button
              type="button"
              onClick={handleShareWinners}
              className="w-full py-1.5 flex items-center justify-center gap-1.5 text-[11.5px] text-muted hover:text-ink transition-colors"
            >
              {sharedCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#11704b]" />
                  <span>Winners copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share the winners</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
              <Shuffle className="w-3.5 h-3.5 text-muted" />
              <span>Popular Alternatives</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/alternatives')}
              className="text-[11.5px] text-muted hover:text-ink transition-colors"
            >
              Browse {TOTAL_PROPRIETARY_COUNT} &gt;
            </button>
          </div>

          <div className="rounded-xl dot-border bg-surface p-2 space-y-1">
            {INITIAL_PROPRIETARY_TARGETS.slice(0, 5).map((alt) => (
              <button
                key={alt.slug}
                type="button"
                onClick={() => onNavigate(`/alternatives/${alt.slug}`)}
                className="w-full flex items-center justify-between gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sunk text-left transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-md border border-line bg-sunk p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                    {alt.favicon ? (
                      <img src={alt.favicon} alt={alt.name} className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-[9px] font-bold text-ink-soft">
                        {alt.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-[12.5px] font-medium text-ink truncate">
                    {alt.name}
                  </span>
                </div>
                <span className="text-[11px] text-muted shrink-0 tabular-nums">
                  {alt.matchedCount || alt.count} alts
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feature Promo Card (replaced compact footer) */}
      <div className="rounded-xl dot-border bg-[#ebf3ff] dark:bg-[#0c1a30] p-3.5">
        <div className="flex items-center gap-2.5 mb-2.5">
          <AiraBoostLogo size={32} />
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-ink leading-tight">
              Feature your launch
            </div>
            <div className="text-[11px] text-muted leading-tight mt-0.5">
              One-time · priority spot
            </div>
          </div>
        </div>

        <p className="text-[11.5px] leading-[1.45] text-ink-soft mb-3">
          Verified badge, top-of-board placement, and a permanent dofollow link.
        </p>

        <div className="flex items-baseline gap-1.5 mb-2.5">
          <span className="text-[15px] font-bold text-ink">$4.99</span>
          <span className="text-[11px] text-muted">/ launch · one-time</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/pricing')}
          className="w-full h-9 rounded-lg bg-[#0367FC] text-white text-[12.5px] font-semibold hover:bg-[#0255d4] transition-colors shadow-2xs"
        >
          Feature now
        </button>
      </div>

      {/* Daily AI Drops Newsletter Signup */}
      {onSubscribeNewsletter && (
        <div className="rounded-xl dot-border bg-surface p-3.5 space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sunk border border-line flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5 text-[#0367FC]" />
            </div>
            <div className="min-w-0">
              <div className="text-[12.5px] font-semibold text-ink leading-tight">
                Daily AI Drops Digest
              </div>
              <div className="text-[10.5px] text-muted leading-tight mt-0.5">
                Get 30 curated AI tools in your inbox
              </div>
            </div>
          </div>

          {subStatus === 'idle' ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const res = onSubscribeNewsletter(subEmail, embedded ? 'Mobile Feed' : 'Right Sidebar');
                if (res.ok) {
                  setSubStatus(res.duplicate ? 'duplicate' : 'subscribed');
                  setSubEmail('');
                }
              }}
              className="flex gap-1.5"
            >
              <input
                type="email"
                required
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label="Newsletter email"
                className="flex-1 min-w-0 h-8 rounded-lg border border-line bg-sunk/50 px-2.5 text-[11.5px] text-ink placeholder:text-faint focus:outline-none focus:border-[#0367FC]"
              />
              <button
                type="submit"
                className="h-8 px-2.5 rounded-lg bg-ink text-paper text-[11px] font-semibold shrink-0 hover:opacity-90"
              >
                Join
              </button>
            </form>
          ) : (
            <div className="rounded-lg bg-sunk/70 border border-line px-2.5 py-2 text-[11px] text-ink flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#11704b]" />
                {subStatus === 'duplicate' ? 'Already subscribed!' : 'Subscribed to Daily Drops!'}
              </span>
              <button
                type="button"
                onClick={() => setSubStatus('idle')}
                className="text-[10.5px] text-muted hover:text-ink underline"
              >
                Add another
              </button>
            </div>
          )}
        </div>
      )}
      </div>
    </aside>
  );
};
