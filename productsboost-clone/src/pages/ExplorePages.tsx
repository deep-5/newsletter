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
  GitCompare,
  MessageSquare,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { LaunchProduct, RoutePath, ToolReview } from '../types';
import {
  PRODUCT_CATEGORIES,
} from '../data/mockData';
import { VerifiedBadge, ProductLogoTile, VoteArrowIcon } from '../components/Icons';
import { LaunchRowCard } from '../components/LaunchRowCard';
import { CommunityAdBanner } from '../components/CommunityAdBanner';

/* ========================= 1. HALL OF FAME (/leaderboard) ========================= */
export const LeaderboardPage: React.FC<{
  products?: LaunchProduct[];
  votedIds?: string[];
  savedIds?: string[];
  compareIds?: string[];
  onToggleVote?: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onToggleCompare?: (id: string) => void;
  onTrackVisit?: (id: string) => void;
  onNavigate: (r: RoutePath) => void;
}> = ({
  products = [],
  votedIds = [],
  savedIds = [],
  compareIds = [],
  onToggleVote = () => {},
  onToggleSave,
  onToggleCompare,
  onTrackVisit = () => {},
  onNavigate,
}) => {
  const ranked = React.useMemo(() => {
    return [...products]
      .sort((a, b) => {
        if (b.votes !== a.votes) return b.votes - a.votes;
        if (Boolean(b.boosted) !== Boolean(a.boosted)) return b.boosted ? 1 : -1;
        return (b.launchedAt || '').localeCompare(a.launchedAt || '');
      })
      .slice(0, 15);
  }, [products]);

  const podium = ranked.slice(0, 3);

  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#0367FC]" />
            <h1 className="text-[22px] font-bold tracking-tight text-ink">Hall of fame</h1>
          </div>
          <p className="text-[13px] text-muted mt-1">
            Top community-ranked AI tools across our daily directory.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="h-9 rounded-xl border border-line bg-surface hover:bg-sunk px-3 text-[12px] font-semibold text-ink transition-colors"
          >
            Browse daily feed
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/submit')}
            className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 text-[12px] font-semibold transition-colors"
          >
            Submit tool
          </button>
        </div>
      </div>

      {podium.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {podium.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onNavigate(`/p/${item.slug}`)}
              className={`rounded-2xl p-4 cursor-pointer transition-all space-y-3 ${
                idx === 0
                  ? 'border-2 border-[#0367FC] bg-[#ebf3ff]/70 dark:bg-[#0c1e3a]/80 shadow-xs'
                  : 'border border-line bg-surface hover:border-line-strong'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    idx === 0
                      ? 'bg-[#D2F801] text-[#161616]'
                      : 'bg-sunk border border-line text-muted'
                  }`}
                >
                  <Crown className="w-3 h-3" />#{idx + 1} {idx === 0 ? 'Leader' : 'Top Pick'}
                </span>
                <span className="rounded-lg bg-surface border border-line px-2 py-0.5 text-[11px] font-bold text-ink tabular-nums">
                  ^ {item.votes}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ProductLogoTile
                  name={item.name}
                  bg={item.logoBg}
                  fg={item.logoFg}
                  icon={item.logoIcon}
                  domain={item.domain}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-ink truncate">{item.name}</div>
                  <div className="text-[11.5px] text-muted truncate">{item.category}</div>
                </div>
              </div>
              <p className="text-[12px] text-ink-soft line-clamp-2 leading-snug">
                {item.tagline}
              </p>
            </div>
          ))}
        </div>
      )}

      {ranked.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-[14.5px] font-bold text-ink">Top ranked directory tools</h2>
          <ol className="space-y-3">
            {ranked.map((item, idx) => (
              <LaunchRowCard
                key={item.id}
                product={item}
                rank={idx + 1}
                hasVoted={votedIds.includes(item.id)}
                isSaved={savedIds.includes(item.id)}
                isCompared={compareIds.includes(item.id)}
                onToggleVote={onToggleVote}
                onToggleSave={onToggleSave}
                onToggleCompare={onToggleCompare}
                onNavigate={onNavigate}
                onTrackVisit={onTrackVisit}
                onSelectCategory={() => onNavigate('/categories')}
              />
            ))}
          </ol>
        </div>
      ) : (
        <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-3">
          <Trophy className="w-6 h-6 text-[#0367FC] mx-auto" />
          <div className="text-[14px] font-semibold text-ink">Loading leaderboard...</div>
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
  const [showAllCats, setShowAllCats] = useState(false);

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

      {/* Categories Grid (collapsed to top 18 by default so tools remain above fold) */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {(q || showAllCats ? visibleCategories : visibleCategories.slice(0, 18)).map((c) => {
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
                    ? 'bg-[#0367FC] text-white border-[#0367FC]'
                    : 'bg-surface border-line text-ink-soft hover:border-line-strong'
                }`}
              >
                {c} <span className="opacity-70 ml-0.5">({count})</span>
              </button>
            );
          })}
        </div>
        {!q && visibleCategories.length > 18 && (
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="text-[12px] font-semibold text-[#0367FC] dark:text-[#66a3ff] hover:underline"
          >
            {showAllCats
              ? 'Show fewer categories'
              : `Show all ${allCategories.length - 1} categories →`}
          </button>
        )}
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

      <CommunityAdBanner variant="compact" badge="SPONSORED" />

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
  compareIds?: string[];
  reviews?: ToolReview[];
  userEmail?: string | null;
  hasVoted: boolean;
  isSaved?: boolean;
  onToggleVote: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onToggleCompare?: (id: string) => void;
  onAddReview?: (review: ToolReview) => void;
  onDeleteReview?: (id: string) => void;
  onTrackVisit: (id: string) => void;
  onNavigate: (r: RoutePath) => void;
}> = ({
  product,
  allProducts = [],
  votedIds = [],
  savedIds = [],
  compareIds = [],
  reviews = [],
  userEmail = null,
  hasVoted,
  isSaved = false,
  onToggleVote,
  onToggleSave,
  onToggleCompare,
  onAddReview,
  onDeleteReview,
  onTrackVisit,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);
  const [screenshotFailed, setScreenshotFailed] = useState(false);
  const [previewTab, setPreviewTab] = useState<'snapshot' | 'highlights' | 'prompt'>('snapshot');
  const [rating, setRating] = useState(5);
  const [authorName, setAuthorName] = useState(
    userEmail ? userEmail.split('@')[0] : ''
  );
  const [commentText, setCommentText] = useState('');

  React.useEffect(() => {
    setScreenshotFailed(false);
    setPreviewTab('snapshot');
  }, [product.id]);

  const productReviews = React.useMemo(
    () => reviews.filter((r) => r.productId === product.id),
    [reviews, product.id]
  );

  const avgRating = React.useMemo(() => {
    if (productReviews.length === 0) return null;
    const sum = productReviews.reduce((s, r) => s + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  }, [productReviews]);

  const isCompared = compareIds.includes(product.id);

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
    const text = window.location.href;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {});
    } else {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        // ignore copy fallback failure
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const hasMixedCategories = similarProducts.some((p) => p.category !== product.category);

  return (
    <div className="px-3 sm:px-5 py-5 space-y-5">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted hover:text-ink transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to daily directory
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

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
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

            {onToggleCompare && (
              <button
                type="button"
                onClick={() => onToggleCompare(product.id)}
                aria-pressed={isCompared}
                className={`h-[54px] px-3 rounded-[10px] border inline-flex items-center gap-1.5 text-[12px] font-semibold transition-colors ${
                  isCompared
                    ? 'border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff]'
                    : 'border-line bg-surface text-muted hover:text-ink hover:bg-sunk'
                }`}
              >
                <GitCompare className="w-4 h-4" />
                <span>{isCompared ? 'Comparing' : 'Compare'}</span>
              </button>
            )}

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
          <span className="inline-flex items-center gap-1 font-semibold text-ink">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            {avgRating ? `${avgRating} (${productReviews.length})` : 'New · Be first to rate'}
          </span>
          <span className="inline-flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" /> {product.domain}
          </span>
          <span className="inline-flex items-center gap-1">
            <MousePointerClick className="w-3.5 h-3.5" /> {product.visits} visits
          </span>
          <span>Added {product.launchedAt || 'Daily'}</span>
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

      {/* Interactive Tool Preview Showcase */}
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
          <div className="min-h-[42px] px-4 py-2 border-b border-line bg-sunk/70 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
              </div>
              <div className="rounded-md border border-line bg-surface px-2.5 py-0.5 text-[11px] font-mono text-muted truncate max-w-[220px]">
                https://{product.domain}
              </div>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-surface border border-line p-0.5 text-[11px]">
              {[
                { id: 'snapshot' as const, label: 'Preview' },
                { id: 'highlights' as const, label: 'Pros & Fit' },
                { id: 'prompt' as const, label: 'Quick Prompt' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPreviewTab(t.id)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    previewTab === t.id
                      ? 'bg-[#0367FC] text-white'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {previewTab === 'snapshot' && (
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
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
                        {product.category}
                      </span>
                      {product.pricing && (
                        <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          {product.pricing}
                        </span>
                      )}
                    </div>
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
          )}

          {previewTab === 'highlights' && (
            <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface">
              <div className="rounded-xl border border-line bg-sunk/40 p-4 space-y-2">
                <div className="text-[12px] font-bold text-ink uppercase tracking-wider">
                  Best Used For
                </div>
                <ul className="space-y-1.5 text-[12.5px] text-ink-soft">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] shrink-0" />
                    <span>Teams &amp; solo builders in {product.category}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] shrink-0" />
                    <span>Model: {product.pricing || 'Freemium'} access via web</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0367FC] shrink-0" />
                    <span>Listed {product.launchedAt} · {product.votes} community upvotes</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-sunk/40 p-4 space-y-2 flex flex-col justify-between">
                <div>
                  <div className="text-[12px] font-bold text-ink uppercase tracking-wider mb-1.5">
                    Quick Evaluation
                  </div>
                  <p className="text-[12.5px] text-muted leading-relaxed">
                    Compare {product.name} side-by-side against similar {product.category} tools before choosing your stack.
                  </p>
                </div>
                {onToggleCompare && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isCompared) onToggleCompare(product.id);
                      onNavigate('/compare');
                    }}
                    className="self-start inline-flex items-center gap-1.5 rounded-lg bg-[#0367FC] text-white px-3 py-1.5 text-[12px] font-semibold"
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    <span>Compare {product.name} →</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {previewTab === 'prompt' && (
            <div className="p-5 sm:p-6 bg-surface space-y-2.5">
              <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-ink">
                <Sparkles className="w-4 h-4 text-[#0367FC]" />
                <span>Starter Workflow to Try {product.name} in 2 Minutes</span>
              </div>
              <div className="rounded-xl border border-line bg-sunk/60 p-3.5 font-mono text-[12px] text-ink-soft leading-relaxed">
                &ldquo;Act as an expert {product.category} assistant. Help me solve [my current task] step by step with clean examples and output ready to use today.&rdquo;
              </div>
              <p className="text-[11.5px] text-muted">
                Open <span className="font-mono text-ink">{product.domain}</span> and test this workflow on a real task before upgrading to a paid plan.
              </p>
            </div>
          )}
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

      {/* Community Reviews & Comments */}
      <section aria-label="User reviews" className="rounded-2xl border border-line bg-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#0367FC]" />
            <h2 className="text-[16px] font-semibold text-ink">
              Community Reviews ({productReviews.length})
            </h2>
          </div>
          {avgRating && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[11px] font-bold text-[#161616]">
              <Star className="w-3 h-3 fill-[#161616]" />
              {avgRating} / 5.0 avg
            </span>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const cleanComment = commentText.trim();
            if (!cleanComment || !onAddReview) return;
            onAddReview({
              id: `rev-${Date.now()}`,
              productId: product.id,
              authorName: authorName.trim() || (userEmail ? userEmail.split('@')[0] : 'Community Member'),
              authorEmail: userEmail || undefined,
              rating,
              comment: cleanComment,
              createdAt: new Date().toISOString(),
            });
            setCommentText('');
          }}
          className="rounded-xl border border-line bg-sunk/40 p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-medium text-ink-soft mr-1">Your rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-4 h-4 ${
                      star <= rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-line-strong'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Great Free Tier', 'Fast & Clean UI', 'Saves Hours'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setCommentText((prev) =>
                      prev.trim() ? `${prev.trim()} · ${chip}` : `${chip} — `
                    )
                  }
                  className="rounded-full border border-line bg-surface hover:border-line-strong px-2.5 py-0.5 text-[10.5px] font-medium text-muted hover:text-ink"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your name (optional)"
              className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink focus:outline-none focus:border-[#0367FC]"
            />
            <input
              type="text"
              required
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={`Write an honest review or tip about ${product.name}...`}
              className="sm:col-span-2 h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink focus:outline-none focus:border-[#0367FC]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="h-9 px-4 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12px] font-semibold transition-colors"
            >
              Post Review
            </button>
          </div>
        </form>

        {productReviews.length === 0 ? (
          <div className="text-[12.5px] text-muted py-2">
            No user reviews yet. Share your experience with <strong>{product.name}</strong> to help other makers!
          </div>
        ) : (
          <div className="divide-y divide-line">
            {productReviews.map((rev) => (
              <div key={rev.id} className="py-3 flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13px] font-semibold text-ink">{rev.authorName}</span>
                    <span className="inline-flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3 h-3 ${
                            s <= rev.rating ? 'text-amber-400 fill-amber-400' : 'text-line-strong'
                          }`}
                        />
                      ))}
                    </span>
                    <span className="text-[11px] text-muted">
                      {rev.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-soft leading-relaxed">{rev.comment}</p>
                </div>
                {onDeleteReview && (
                  <button
                    type="button"
                    onClick={() => onDeleteReview(rev.id)}
                    aria-label="Delete review"
                    className="p-1.5 rounded-lg text-muted hover:text-red-500 hover:bg-red-500/10 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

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

      {/* Similar Launches + Sponsored Community Recommendation */}
      <section aria-label="Sponsored community" className="pt-1">
        <CommunityAdBanner variant="row" badge="SPONSORED COMMUNITY" />
      </section>

      {similarProducts.length > 0 && (
        <section aria-label="Similar launches" className="pt-2 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[16px] font-bold tracking-tight text-ink">Similar launches</h2>
              <p className="text-[12px] text-muted">
                {hasMixedCategories
                  ? 'Related & popular AI tools across the directory'
                  : `More tools in ${product.category}`}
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
                isCompared={compareIds.includes(sim.id)}
                onToggleVote={onToggleVote}
                onToggleSave={onToggleSave}
                onToggleCompare={onToggleCompare}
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
