import React, { useState } from 'react';
import {
  ArrowUpRight,
  Search,
  Trophy,
  CheckCircle2,
  Share2,
  Check,
  ShieldCheck,
  Globe,
  MousePointerClick,
  ArrowLeft,
  Crown,
  Bookmark,
} from 'lucide-react';
import { LaunchProduct, RoutePath } from '../types';
import {
  HALL_OF_FAME_WEEKS,
  PRODUCT_CATEGORIES,
} from '../data/mockData';
import { VerifiedBadge, ProductLogoTile, VoteArrowIcon } from '../components/Icons';
import { LaunchRowCard } from '../components/LaunchRowCard';

/* ========================= 1. HALL OF FAME (/leaderboard) ========================= */
export const LeaderboardPage: React.FC<{ onNavigate: (r: RoutePath) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="px-4 sm:px-6 py-7 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-gold" />
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Hall of fame</h1>
        </div>
        <p className="text-[13px] text-muted mt-1">
          Archive of weekly Top 3 winners ranked by community upvotes from Monday to Sunday.
        </p>
      </div>

      {HALL_OF_FAME_WEEKS.length === 0 ? (
        <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2">
          <Trophy className="w-6 h-6 text-muted mx-auto opacity-60" />
          <div className="text-[14px] font-semibold text-ink">No winners archived yet</div>
          <p className="text-[12.5px] text-muted">
            Weekly Hall of fame podiums will appear here after tools are launched.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {HALL_OF_FAME_WEEKS.map((wk) => (
            <div key={wk.week} className="rounded-2xl dot-border bg-surface p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-bold text-ink">Week {wk.week}</span>
                  <span className="text-[12px] text-muted">{wk.dateRange}, {wk.year}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Crown className="w-3.5 h-3.5 text-gold fill-gold" /> Top 3 podium
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {wk.winners.map((w) => (
                  <div
                    key={w.slug}
                    onClick={() => onNavigate(`/p/${w.slug}`)}
                    className={`rounded-xl border p-3.5 cursor-pointer transition-colors ${
                      w.rank === 1
                        ? 'border-gold/50 bg-gold-wash/60'
                        : 'border-line bg-surface hover:border-line-strong'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-muted">
                        #{w.rank} {w.rank === 1 ? 'Winner' : 'Place'}
                      </span>
                      <span className="rounded-md bg-surface border border-line px-1.5 py-0.5 text-[11px] font-bold text-ink">
                        ^ {w.votes}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ProductLogoTile
                        name={w.name}
                        bg={w.logoBg}
                        fg={w.logoFg}
                        icon={w.logoIcon}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-ink truncate">{w.name}</div>
                        <div className="text-[11px] text-muted truncate">{w.domain}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ========================= 5. CATEGORIES PAGE (/categories, /search) ========================= */
export const SearchPage: React.FC<{
  products: LaunchProduct[];
  onNavigate: (r: RoutePath) => void;
}> = ({ products, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [limit, setLimit] = useState(50);

  const categoryCounts = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      const cat = p.category || 'Others';
      map.set(cat, (map.get(cat) || 0) + 1);
      if (Array.isArray(p.tags)) {
        for (const t of p.tags) {
          if (t && t !== cat) {
            map.set(t, (map.get(t) || 0) + 1);
          }
        }
      }
    }
    return map;
  }, [products]);

  const allCategories = React.useMemo(() => {
    const dynamicCats = Array.from(categoryCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([c]) => c);
    return Array.from(new Set(['All', ...PRODUCT_CATEGORIES, ...dynamicCats]));
  }, [categoryCounts]);

  const q = query.trim().toLowerCase();

  const visibleCategories = React.useMemo(() => {
    if (!q) return allCategories;
    const matched = allCategories.filter(
      (c) => c === 'All' || c.toLowerCase().includes(q)
    );
    return matched.length > 1 ? matched : allCategories;
  }, [allCategories, q]);

  const filtered = products.filter((p) => {
    const matchesCat =
      category === 'All' || p.category === category || p.tags?.includes(category);
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.domain.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="px-4 sm:px-6 py-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Categories</h1>
          <p className="text-[13px] text-muted mt-1">
            Browse all {allCategories.length - 1} categories across {products.length.toLocaleString()} live AI tools.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full border border-line bg-sunk px-2.5 py-0.5 text-[11px] font-medium text-muted">
          {allCategories.length - 1} categories
        </span>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(50);
          }}
          placeholder="Search categories, tools, taglines, or domains…"
          className="w-full h-11 rounded-xl border border-line bg-surface pl-10 pr-4 text-[13.5px] text-ink focus:outline-none focus:border-ink"
        />
      </div>

      {/* All Categories Grid */}
      <div className="flex flex-wrap gap-1.5">
        {visibleCategories.map((c) => {
          const count = c === 'All' ? products.length : categoryCounts.get(c) || 0;
          if (c !== 'All' && count === 0) return null;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c);
                setLimit(50);
              }}
              className={`rounded-full px-3 py-1 text-[11.5px] font-medium border transition-colors ${
                category === c
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-surface border-line text-ink-soft hover:border-line-strong'
              }`}
            >
              {c} <span className="opacity-65 ml-0.5">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[12px] text-muted pt-1">
        <span>
          {category === 'All' ? 'All categories' : category} · {filtered.length}{' '}
          {filtered.length === 1 ? 'tool' : 'tools'}
        </span>
        {category !== 'All' && (
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="text-[11.5px] font-medium text-ink hover:underline"
          >
            Clear category
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {filtered.slice(0, limit).map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(`/p/${item.slug}`)}
            className="row-card p-3.5 flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ProductLogoTile
                name={item.name}
                bg={item.logoBg}
                fg={item.logoFg}
                icon={item.logoIcon}
                domain={item.domain}
                size="sm"
              />
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-ink truncate">{item.name}</div>
                <div className="text-[12px] text-muted truncate">{item.tagline}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline rounded-md bg-sunk border border-line px-2 py-0.5 text-[10.5px] text-muted">
                {item.category}
              </span>
              <span className="rounded-md bg-sunk border border-line px-2 py-0.5 text-[11px] font-semibold">
                ^ {item.votes}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > limit && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setLimit((l) => l + 50)}
            className="rounded-full border border-line bg-surface hover:bg-sunk px-5 py-2 text-[12.5px] font-semibold text-ink"
          >
            Load more ({filtered.length - limit} remaining)
          </button>
        </div>
      )}
    </div>
  );
};

/* ========================= 6. PRODUCT DETAIL (/p/[slug]) ========================= */
export const ProductDetailPage: React.FC<{
  product: LaunchProduct;
  allProducts?: LaunchProduct[];
  votedIds?: string[];
  savedIds?: string[];
  hasVoted: boolean;
  isSaved?: boolean;
  onToggleVote: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onTrackVisit: (id: string) => void;
  onNavigate: (r: RoutePath) => void;
}> = ({
  product,
  allProducts = [],
  votedIds = [],
  savedIds = [],
  hasVoted,
  isSaved = false,
  onToggleVote,
  onToggleSave,
  onTrackVisit,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);
  const [screenshotFailed, setScreenshotFailed] = useState(false);

  React.useEffect(() => {
    setScreenshotFailed(false);
  }, [product.id]);

  const similarProducts = React.useMemo(() => {
    const others = allProducts.filter((p) => p.id !== product.id);
    const sameCategory = others
      .filter((p) => p.category === product.category)
      .sort((a, b) => Number(Boolean(b.boosted)) - Number(Boolean(a.boosted)) || b.votes - a.votes);
    if (sameCategory.length >= 5) return sameCategory.slice(0, 5);

    const seen = new Set(sameCategory.map((p) => p.id));
    const productTags = new Set(product.tags || []);
    const tagMatches = others
      .filter((p) => !seen.has(p.id) && p.tags?.some((t) => productTags.has(t)))
      .sort((a, b) => b.votes - a.votes);
    const combined = [...sameCategory, ...tagMatches];
    if (combined.length >= 5) return combined.slice(0, 5);

    const combinedIds = new Set(combined.map((p) => p.id));
    const fallback = others
      .filter((p) => !combinedIds.has(p.id))
      .sort((a, b) => b.votes - a.votes);
    return [...combined, ...fallback].slice(0, 5);
  }, [allProducts, product.id, product.category, product.tags]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-3 sm:px-5 py-5 space-y-5">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Week {product.week} board
      </button>

      {/* Main Header Card */}
      <div className={`row-card p-5 sm:p-6 space-y-5 ${product.boosted ? 'is-boosted' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <ProductLogoTile
              name={product.name}
              bg={product.logoBg}
              fg={product.logoFg}
              icon={product.logoIcon}
              domain={product.domain}
              size="lg"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-[22px] font-bold text-ink leading-tight">{product.name}</h1>
                {product.verified && <VerifiedBadge className="w-5 h-5" />}
                {product.boosted && (
                  <span className="rounded-md border border-[#0367FC]/30 bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2 py-0.5 text-[11px] font-semibold text-[#0367FC] dark:text-[#66a3ff]">
                    Featured
                  </span>
                )}
              </div>
              <p className="text-[13.5px] text-muted mt-1">{product.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleVote(product.id)}
              className={`vote-btn ${
                product.boosted
                  ? `vote-featured ${hasVoted ? 'vote-on' : ''}`
                  : hasVoted
                    ? 'vote-on'
                    : 'vote-off'
              }`}
            >
              <VoteArrowIcon className="w-3.5 h-3.5" active={hasVoted} featured={product.boosted} />
              <span>{product.votes}</span>
            </button>

            {onToggleSave && (
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove bookmark' : 'Bookmark tool'}
                className={`h-[54px] w-[46px] rounded-[10px] border inline-flex items-center justify-center transition-colors ${
                  isSaved
                    ? 'border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff]'
                    : 'border-line bg-surface text-muted hover:text-ink hover:bg-sunk'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            )}

            <a
              href={product.url}
              target="_blank"
              rel={product.boosted ? 'noopener noreferrer' : 'noopener noreferrer nofollow'}
              onClick={() => onTrackVisit(product.id)}
              className="h-[54px] rounded-[10px] bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors shadow-2xs"
            >
              <span>Visit website</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-line text-[12px] text-muted">
          <button
            type="button"
            onClick={() => onNavigate('/categories')}
            className="rounded-md bg-sunk border border-line px-2 py-0.5 text-ink-soft hover:border-line-strong font-medium transition-colors"
          >
            {product.category}
          </button>
          <span className="inline-flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" /> {product.domain}
          </span>
          <span className="inline-flex items-center gap-1">
            <MousePointerClick className="w-3.5 h-3.5" /> {product.visits} visits
          </span>
          <span>Launched Week {product.week}, {product.year}</span>
          <span>by {product.makerName}</span>
        </div>

        {/* Share bar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] text-muted mr-1">Share:</span>
          {[
            {
              label: 'X',
              href: `https://x.com/intent/tweet?text=${encodeURIComponent(
                `${product.name} — ${product.tagline}`
              )}&url=${encodeURIComponent(window.location.href)}`,
            },
            {
              label: 'LinkedIn',
              href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                window.location.href
              )}`,
            },
            {
              label: 'Reddit',
              href: `https://www.reddit.com/submit?url=${encodeURIComponent(
                window.location.href
              )}&title=${encodeURIComponent(product.name)}`,
            },
          ].map((net) => (
            <a
              key={net.label}
              href={net.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line bg-surface hover:bg-sunk px-2.5 py-1 text-[11.5px] font-medium text-ink-soft"
            >
              {net.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface hover:bg-sunk px-2.5 py-1 text-[11.5px] font-medium text-ink"
          >
            {copied ? <Check className="w-3 h-3 text-[#0367FC]" /> : <Share2 className="w-3 h-3" />}
            <span>{copied ? 'Copied!' : 'Copy link'}</span>
          </button>
        </div>
      </div>

      {/* Product Screenshot Preview (100% locally hosted, with built-in AIRABoost fallback preview) */}
      {product.screenshot && !screenshotFailed ? (
        <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-xs">
          <img
            src={product.screenshot}
            alt={`${product.name} screenshot`}
            loading="lazy"
            onError={() => setScreenshotFailed(true)}
            className="w-full max-h-[440px] object-cover object-top bg-sunk"
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-xs">
          <div className="h-9 px-4 border-b border-line bg-sunk/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
            </div>
            <div className="rounded-md border border-line bg-surface px-3 py-0.5 text-[11px] font-mono text-muted truncate max-w-[260px]">
              {product.domain}
            </div>
            <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616] shrink-0">
              Official Site
            </span>
          </div>
          <div className="relative p-6 sm:p-8 bg-gradient-to-br from-[#161616] via-[#04368a] to-[#0367FC] text-white overflow-hidden">
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-4 min-w-0">
                <ProductLogoTile
                  name={product.name}
                  bg={product.logoBg}
                  fg={product.logoFg}
                  icon={product.logoIcon}
                  domain={product.domain}
                  size="lg"
                />
                <div className="space-y-1.5 min-w-0">
                  <span className="inline-flex items-center rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
                    {product.category}
                  </span>
                  <h3 className="text-[20px] font-bold leading-snug text-white">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-white/85 leading-relaxed max-w-xl">
                    {product.tagline}
                  </p>
                </div>
              </div>
              <a
                href={product.url}
                target="_blank"
                rel={product.boosted ? 'noopener noreferrer' : 'noopener noreferrer nofollow'}
                onClick={() => onTrackVisit(product.id)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#D2F801] text-[#161616] hover:opacity-90 px-4 py-2.5 text-[12.5px] font-bold transition-opacity shrink-0 shadow-xs"
              >
                <span>Open {product.domain}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* What is [Product]? */}
      <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-[16px] font-semibold text-ink">Overview — What is {product.name}?</h2>
          {product.pricing && (
            <span className="rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[11px] font-bold text-[#161616]">
              {product.pricing}
            </span>
          )}
        </div>
        <div className="space-y-2.5 text-[13.5px] text-ink-soft leading-relaxed">
          {product.description.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {product.tags && product.tags.length > 0 && (
          <div className="pt-2 flex flex-wrap gap-1.5">
            {product.tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onNavigate('/categories')}
                className="rounded-md bg-sunk border border-line hover:border-line-strong px-2 py-0.5 text-[11px] font-medium text-ink-soft transition-colors"
              >
                {t}
              </button>
            ))}
          </div>
        )}
        {product.features && product.features.length > 0 && (
          <div className="pt-3 border-t border-line space-y-2">
            <h3 className="text-[13px] font-semibold text-ink">Key Features</h3>
            <ul className="space-y-1.5 text-[12.5px] text-ink-soft">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] dark:text-[#66a3ff] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Official Domain Info */}
      <div className="rounded-2xl border border-line bg-surface p-5 space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#0367FC] dark:text-[#66a3ff]" />
          <h2 className="text-[16px] font-semibold text-ink">Official Link &amp; Verification</h2>
        </div>
        <p className="text-[13px] text-muted leading-relaxed">
          {product.name} links directly to its official website at{' '}
          <span className="font-mono text-ink">{product.domain}</span>. Always verify pricing and terms directly on the official website before subscribing.
        </p>
      </div>

      {/* Similar Launches */}
      {similarProducts.length > 0 && (
        <section aria-label="Similar launches" className="pt-2 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[16px] font-bold tracking-tight text-ink">Similar launches</h2>
              <p className="text-[12px] text-muted">
                More tools in {product.category}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/categories')}
              className="text-[12px] font-semibold text-[#0367FC] dark:text-[#66a3ff] hover:underline"
            >
              Browse categories &gt;
            </button>
          </div>

          <ol className="space-y-3">
            {similarProducts.map((sim, idx) => (
              <LaunchRowCard
                key={sim.id}
                product={sim}
                rank={idx + 1}
                hasVoted={votedIds.includes(sim.id)}
                isSaved={savedIds.includes(sim.id)}
                onToggleVote={onToggleVote}
                onToggleSave={onToggleSave}
                onNavigate={onNavigate}
                onTrackVisit={onTrackVisit}
                onSelectCategory={() => onNavigate('/categories')}
              />
            ))}
          </ol>
        </section>
      )}
    </div>
  );
};
