import React, { useState } from 'react';
import {
  ArrowUpRight,
  Search,
  Trophy,
  BookOpen,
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
  GUIDES_DATA,
  HALL_OF_FAME_WEEKS,
  PRODUCT_CATEGORIES,
} from '../data/mockData';
import { VerifiedBadge, ProductLogoTile, VoteArrowIcon } from '../components/Icons';

/* ========================= 1. PRODUCT REVIEWS (/products) ========================= */
export const ProductsReviewsPage: React.FC<{
  products: LaunchProduct[];
  onNavigate: (r: RoutePath) => void;
}> = ({ products, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pricingFilter, setPricingFilter] = useState<'All' | 'Freemium' | 'Preview'>('All');
  const [sortMode, setSortMode] = useState<'default' | 'votes' | 'az'>('default');
  const [limit, setLimit] = useState(30);
  const [showAllCats, setShowAllCats] = useState(false);

  const categoryMatched =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (p) => p.category === selectedCategory || p.tags?.includes(selectedCategory)
        );

  const pricingMatched =
    pricingFilter === 'All'
      ? categoryMatched
      : pricingFilter === 'Freemium'
        ? categoryMatched.filter((p) => (p.pricing || '').toLowerCase().includes('freemium'))
        : categoryMatched.filter((p) => Boolean(p.screenshot));

  const filtered =
    sortMode === 'votes'
      ? [...pricingMatched].sort((a, b) => b.votes - a.votes)
      : sortMode === 'az'
        ? [...pricingMatched].sort((a, b) => a.name.localeCompare(b.name))
        : pricingMatched;

  return (
    <div className="px-4 sm:px-6 py-7 space-y-6">
      <div>
        <h1 className="text-[22px] font-bold tracking-tight text-ink">
          Product reviews and new launches
        </h1>
        <p className="text-[13px] text-muted mt-1">
          Browse {products.length.toLocaleString()} verified AI tools across {PRODUCT_CATEGORIES.length - 1} categories.
        </p>
      </div>

      {/* Pricing & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'All' as const, label: 'All tools' },
            { id: 'Freemium' as const, label: 'Freemium' },
            { id: 'Preview' as const, label: 'With screenshots' },
          ].map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => {
                setPricingFilter(tier.id);
                setLimit(30);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11.5px] font-medium border transition-colors ${
                pricingFilter === tier.id
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-surface border-line text-ink-soft hover:border-line-strong'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>

        <select
          aria-label="Sort products"
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value as 'default' | 'votes' | 'az')}
          className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink focus:outline-none"
        >
          <option value="default">Sort: Featured</option>
          <option value="votes">Sort: Most upvoted</option>
          <option value="az">Sort: A – Z</option>
        </select>
      </div>

      {/* Category Pills */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {(showAllCats ? PRODUCT_CATEGORIES : PRODUCT_CATEGORIES.slice(0, 24)).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLimit(30);
                }}
                className={`rounded-full px-3 py-1.5 text-[12px] font-medium border transition-colors ${
                  active
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-surface border-line text-ink-soft hover:border-line-strong hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        {PRODUCT_CATEGORIES.length > 24 && (
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="text-[12px] font-semibold text-ink hover:underline"
          >
            {showAllCats
              ? 'Show fewer categories'
              : `Show all ${PRODUCT_CATEGORIES.length - 1} categories →`}
          </button>
        )}
      </div>

      {/* Recently Launched Directory Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[12px] text-muted">
          <span className="font-semibold text-ink">Verified AI Tools</span>
          <span>{filtered.length} products</span>
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filtered.slice(0, limit).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onNavigate(`/p/${item.slug}`)}
                  className="row-card p-4 cursor-pointer flex items-start gap-3.5"
                >
                  <ProductLogoTile
                    name={item.name}
                    bg={item.logoBg}
                    fg={item.logoFg}
                    icon={item.logoIcon}
                    domain={item.domain}
                    size="md"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-semibold text-ink truncate">{item.name}</span>
                      {item.boosted && item.verified && <VerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                    </div>
                    <p className="text-[12px] text-muted line-clamp-2 mt-0.5 leading-snug">
                      {item.tagline}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[11px] text-faint">
                      <span className="rounded bg-sunk px-1.5 py-0.5 text-ink-soft font-medium">
                        {item.category}
                      </span>
                      <span className="truncate">{item.domain}</span>
                      {item.pricing && (
                        <span className="rounded bg-sunk px-1.5 py-0.5 text-[#11704b] dark:text-[#6fdcae] font-medium">
                          {item.pricing}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filtered.length > limit && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setLimit((l) => l + 30)}
                  className="rounded-full border border-line bg-surface hover:bg-sunk px-5 py-2 text-[12.5px] font-semibold text-ink"
                >
                  Load more ({filtered.length - limit} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2">
            <div className="text-[14px] font-semibold text-ink">No tools listed yet</div>
            <p className="text-[12.5px] text-muted">
              Add your tools or submit a new product to display it here.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/submit')}
              className="mt-2 rounded-lg bg-ink text-paper px-3.5 py-1.5 text-[12px] font-semibold"
            >
              + Submit launch
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ========================= 2. GUIDES (/guides) ========================= */
export const GuidesPage: React.FC = () => {
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const activeGuide = GUIDES_DATA.find((g) => g.id === selectedGuideId);

  if (activeGuide) {
    return (
      <div className="px-4 sm:px-6 py-7 space-y-5 max-w-2xl">
        <button
          type="button"
          onClick={() => setSelectedGuideId(null)}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All guides
        </button>
        <div className="space-y-2">
          <span className="rounded-full bg-sunk border border-line px-2.5 py-0.5 text-[11px] font-medium text-muted">
            {activeGuide.category} · {activeGuide.readTime}
          </span>
          <h1 className="text-[24px] font-bold tracking-tight text-ink leading-snug">
            {activeGuide.title}
          </h1>
          <p className="text-[13.5px] text-muted leading-relaxed">{activeGuide.excerpt}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
          <h2 className="text-[14px] font-semibold text-ink">Key checklist</h2>
          <ul className="space-y-2.5 text-[13px] text-ink-soft">
            {activeGuide.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#11704b] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 py-7 space-y-6">
      <div>
        <h1 className="text-[22px] font-bold tracking-tight text-ink">
          Make better product decisions
        </h1>
        <p className="text-[13px] text-muted mt-1">
          Practical guides on vetting new software tools, checking legitimacy, and picking alternatives.
        </p>
      </div>

      <div className="space-y-3">
        {GUIDES_DATA.map((guide) => (
          <div
            key={guide.id}
            onClick={() => setSelectedGuideId(guide.id)}
            className="row-card p-5 cursor-pointer flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{guide.category}</span>
                <span>·</span>
                <span>{guide.readTime}</span>
                <span>·</span>
                <span>Updated {guide.updatedAt}</span>
              </div>
              <h2 className="text-[15.5px] font-semibold text-ink">{guide.title}</h2>
              <p className="text-[12.5px] text-muted leading-relaxed">{guide.excerpt}</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted shrink-0 mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ========================= 3. HALL OF FAME (/leaderboard) ========================= */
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
  hasVoted: boolean;
  isSaved?: boolean;
  onToggleVote: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onTrackVisit: (id: string) => void;
  onNavigate: (r: RoutePath) => void;
}> = ({
  product,
  hasVoted,
  isSaved = false,
  onToggleVote,
  onToggleSave,
  onTrackVisit,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-4 sm:px-6 py-7 space-y-6 max-w-3xl">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Week {product.week} board
      </button>

      {/* Main Header Card */}
      <div className={`row-card p-5 sm:p-6 space-y-5 ${product.boosted ? 'is-boosted' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <ProductLogoTile
              name={product.name}
              bg={product.logoBg}
              fg={product.logoFg}
              icon={product.logoIcon}
              domain={product.domain}
              size="lg"
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-[22px] font-bold text-ink">{product.name}</h1>
                {product.verified && <VerifiedBadge className="w-5 h-5" />}
                {product.boosted && (
                  <span className="rounded-md border border-[#4f46e5]/30 bg-[#eef2ff] dark:bg-[#1e2246] px-2 py-0.5 text-[11px] font-semibold text-[#4338ca] dark:text-[#c7d2fe]">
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
                    ? 'border-ink bg-sunk text-ink'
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
              className="h-[54px] rounded-[10px] bg-ink text-paper px-4 inline-flex items-center gap-1.5 text-[13px] font-semibold hover:opacity-90"
            >
              <span>Visit website</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-line text-[12px] text-muted">
          <span className="rounded-md bg-sunk border border-line px-2 py-0.5 text-ink-soft font-medium">
            {product.category}
          </span>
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
            {copied ? <Check className="w-3 h-3 text-[#11704b]" /> : <Share2 className="w-3 h-3" />}
            <span>{copied ? 'Copied!' : 'Copy link'}</span>
          </button>
        </div>
      </div>

      {/* Product Screenshot Preview */}
      {product.screenshot && (
        <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-xs">
          <img
            src={product.screenshot}
            alt={`${product.name} screenshot`}
            loading="lazy"
            className="w-full max-h-[420px] object-cover object-top"
          />
        </div>
      )}

      {/* What is [Product]? */}
      <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-[16px] font-semibold text-ink">Overview — What is {product.name}?</h2>
          {product.pricing && (
            <span className="rounded-full border border-emerald-200 dark:border-emerald-500/30 bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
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
              <span
                key={t}
                className="rounded-md bg-sunk border border-line px-2 py-0.5 text-[11px] font-medium text-ink-soft"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        {product.features && product.features.length > 0 && (
          <div className="pt-3 border-t border-line space-y-2">
            <h3 className="text-[13px] font-semibold text-ink">Key Features</h3>
            <ul className="space-y-1.5 text-[12.5px] text-ink-soft">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#11704b] shrink-0 mt-0.5" />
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
          <ShieldCheck className="w-4 h-4 text-[#11704b]" />
          <h2 className="text-[16px] font-semibold text-ink">Official Link &amp; Verification</h2>
        </div>
        <p className="text-[13px] text-muted leading-relaxed">
          {product.name} links directly to its official website at{' '}
          <span className="font-mono text-ink">{product.domain}</span>. Always verify pricing and terms directly on the official website before subscribing.
        </p>
      </div>
    </div>
  );
};
