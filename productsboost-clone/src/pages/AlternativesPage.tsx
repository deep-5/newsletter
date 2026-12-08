import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Check,
  Crown,
  Filter,
  Github,
  Scale,
  Search,
  Share2,
  Shuffle,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  INITIAL_OPENSOURCE_TOOLS,
  INITIAL_PROPRIETARY_TARGETS,
  OpenSourceAltTool,
  ProprietaryTarget,
  TOTAL_OPENSOURCE_COUNT,
  TOTAL_PROPRIETARY_COUNT,
} from '../data/openAlternativesData';
import { RoutePath } from '../types';
import { CommunityAdBanner } from '../components/CommunityAdBanner';

interface AlternativesPageProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const PAGE_SIZE = 24;

type CollectionFilter = 'all' | 'ai' | 'mit' | 'top_stars';
type SortOrder = 'popular' | 'stars' | 'az' | 'za';

function getDomainFavicon(url?: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.hostname)}&sz=64`;
  } catch {
    return '';
  }
}

function AltFavicon({
  src,
  url,
  name,
  sizeClass = 'w-9 h-9',
  textClass = 'text-xs',
}: {
  src: string;
  url?: string;
  name: string;
  sizeClass?: string;
  textClass?: string;
}) {
  const resolvedSrc = src || getDomainFavicon(url);
  const [failed, setFailed] = useState(false);

  if (!resolvedSrc || failed) {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-xl border border-line bg-sunk flex items-center justify-center font-bold text-ink-soft ${textClass}`}
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-xl border border-line bg-sunk p-1.5 flex items-center justify-center overflow-hidden`}
    >
      <img
        src={resolvedSrc}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain rounded-sm"
      />
    </div>
  );
}

function formatStars(stars: number): string {
  if (!stars) return '0';
  return stars.toLocaleString('en-US');
}

function isAiTool(tool: OpenSourceAltTool): boolean {
  const hay = `${tool.tagline} ${tool.categories.join(' ')}`.toLowerCase();
  return hay.includes('ai') || hay.includes('llm') || hay.includes('agent') || hay.includes('model');
}

export const AlternativesPage: React.FC<AlternativesPageProps> = ({
  currentRoute,
  onNavigate,
}) => {
  const [proprietary, setProprietary] = useState<ProprietaryTarget[]>(
    INITIAL_PROPRIETARY_TARGETS
  );
  const [tools, setTools] = useState<OpenSourceAltTool[]>(INITIAL_OPENSOURCE_TOOLS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Listing / Filtering State
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'proprietary' | 'tools'>('proprietary');
  const [collection, setCollection] = useState<CollectionFilter>('all');
  const [orderBy, setOrderBy] = useState<SortOrder>('popular');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // 3-Column OpenAlternative Filter State
  const [filterAltQuery, setFilterAltQuery] = useState('');
  const [filterCatQuery, setFilterCatQuery] = useState('');
  const [filterLicQuery, setFilterLicQuery] = useState('');
  const [selectedAlts, setSelectedAlts] = useState<string[]>([]);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedLics, setSelectedLics] = useState<string[]>([]);

  // Detail & Pagination State
  const [detailSort, setDetailSort] = useState<'stars' | 'az'>('stars');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/data/openalternatives.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.proprietary) && data.proprietary.length > 0) {
          setProprietary(data.proprietary);
        }
        if (Array.isArray(data.tools) && data.tools.length > 0) {
          setTools(data.tools);
        }
        setIsLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setIsLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    query,
    activeTab,
    collection,
    orderBy,
    selectedAlts,
    selectedCats,
    selectedLics,
    currentRoute,
  ]);

  const slug = currentRoute.startsWith('/alternatives/')
    ? currentRoute.slice('/alternatives/'.length).replace(/\/+$/, '')
    : null;

  const propBySlug = useMemo(() => {
    const map = new Map<string, ProprietaryTarget>();
    for (const p of proprietary) {
      map.set(p.slug, p);
    }
    return map;
  }, [proprietary]);

  const toolsByPropSlug = useMemo(() => {
    const map = new Map<string, OpenSourceAltTool[]>();
    for (const t of tools) {
      for (const altSlug of t.alternativeTo) {
        const list = map.get(altSlug);
        if (list) list.push(t);
        else map.set(altSlug, [t]);
      }
    }
    for (const [, list] of map) {
      list.sort((a, b) => b.stars - a.stars);
    }
    return map;
  }, [tools]);

  // Real Filter Option Counts for the 3-column OpenAlternative Filter Box
  const altFilterOptions = useMemo(() => {
    const q = filterAltQuery.trim().toLowerCase();
    return proprietary
      .map((p) => ({
        slug: p.slug,
        name: p.name,
        count: toolsByPropSlug.get(p.slug)?.length ?? p.matchedCount ?? 0,
      }))
      .filter((item) => item.count > 0 && (!q || item.name.toLowerCase().includes(q)))
      .sort((a, b) => b.count - a.count);
  }, [proprietary, toolsByPropSlug, filterAltQuery]);

  const catFilterOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      for (const c of t.categories) {
        counts.set(c, (counts.get(c) || 0) + 1);
      }
    }
    const q = filterCatQuery.trim().toLowerCase();
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .filter((item) => !q || item.name.toLowerCase().includes(q))
      .sort((a, b) => b.count - a.count);
  }, [tools, filterCatQuery]);

  const licFilterOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      if (t.license) {
        counts.set(t.license, (counts.get(t.license) || 0) + 1);
      }
    }
    const q = filterLicQuery.trim().toLowerCase();
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .filter((item) => !q || item.name.toLowerCase().includes(q))
      .sort((a, b) => b.count - a.count);
  }, [tools, filterLicQuery]);

  const activeFilterCount = selectedAlts.length + selectedCats.length + selectedLics.length;

  const toggleSelection = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
    setActiveTab('tools');
  };

  const clearAllFilters = () => {
    setSelectedAlts([]);
    setSelectedCats([]);
    setSelectedLics([]);
    setCollection('all');
    setQuery('');
  };

  const filteredProprietary = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = proprietary.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.slug.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (orderBy === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (orderBy === 'za') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...list].sort(
      (a, b) =>
        (toolsByPropSlug.get(b.slug)?.length ?? b.matchedCount) -
        (toolsByPropSlug.get(a.slug)?.length ?? a.matchedCount)
    );
  }, [proprietary, query, orderBy, toolsByPropSlug]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = tools.filter((t) => {
      if (collection === 'ai' && !isAiTool(t)) return false;
      if (collection === 'mit' && t.license !== 'MIT') return false;
      if (collection === 'top_stars' && t.stars < 10000) return false;
      if (
        selectedAlts.length > 0 &&
        !t.alternativeTo.some((alt) => selectedAlts.includes(alt))
      ) {
        return false;
      }
      if (
        selectedCats.length > 0 &&
        !t.categories.some((c) => selectedCats.includes(c))
      ) {
        return false;
      }
      if (selectedLics.length > 0 && !selectedLics.includes(t.license)) {
        return false;
      }
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.license.toLowerCase().includes(q) ||
        t.categories.some((c) => c.toLowerCase().includes(q)) ||
        t.alternativeTo.some((a) => a.toLowerCase().includes(q))
      );
    });

    if (orderBy === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (orderBy === 'za') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return [...list].sort((a, b) => b.stars - a.stars);
  }, [tools, query, collection, selectedAlts, selectedCats, selectedLics, orderBy]);

  /* ==================== DETAIL ROUTE: /alternatives/:slug ==================== */
  if (slug) {
    const target = propBySlug.get(slug);
    const rawMatches = toolsByPropSlug.get(slug) || [];
    const matchingTools =
      detailSort === 'az'
        ? [...rawMatches].sort((a, b) => a.name.localeCompare(b.name))
        : rawMatches;

    if (!target) {
      return (
        <div className="px-4 sm:px-6 py-7 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('/alternatives')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Alternatives
          </button>

          <div className="rounded-2xl dot-border bg-surface p-8 text-center">
            {!isLoaded ? (
              <p className="text-[13px] text-muted">Loading open source alternatives...</p>
            ) : (
              <>
                <h2 className="text-base font-semibold text-ink">Alternative not found</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/alternatives')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0367FC] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  Browse all alternatives
                </button>
              </>
            )}
          </div>
        </div>
      );
    }

    const handleCopy = () => {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    };

    return (
      <div className="px-3 sm:px-5 py-6 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/alternatives')}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Alternatives</span>
            <span className="text-faint">/</span>
            <span className="text-ink font-semibold">{target.name}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface hover:bg-sunk px-2.5 py-1 text-[11.5px] font-medium text-ink"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#0367FC]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link copied' : 'Share'}</span>
          </button>
        </div>

        {/* 2-Column Editorial Detail Layout matching OpenAlternative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Main Ranked List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-6">
              {target.favicon && (
                <img
                  src={target.favicon}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rotate-12 opacity-[0.06]"
                />
              )}
              <div className="relative space-y-3">
                <div className="flex items-center gap-3">
                  <AltFavicon
                    src={target.favicon}
                    name={target.name}
                    sizeClass="w-12 h-12"
                    textClass="text-sm"
                  />
                  <div>
                    <h1 className="text-[20px] sm:text-[23px] font-bold tracking-tight text-ink leading-tight">
                      Open Source {target.name} Alternatives
                    </h1>
                    <p className="text-[12.5px] text-muted mt-0.5">
                      A curated collection of {matchingTools.length > 0 ? matchingTools.length : target.count} open-source alternatives to {target.name}.
                    </p>
                  </div>
                </div>

                {target.description && (
                  <p className="text-[13px] leading-relaxed text-ink-soft">
                    {target.description}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-line">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10.5px] font-bold text-[#161616]">
                    <Shuffle className="w-3 h-3" />
                    {matchingTools.length > 0
                      ? `${matchingTools.length} verified repositories`
                      : `${target.count || 0} listed on OpenAlternative`}
                  </span>
                  {matchingTools.length > 1 && (
                    <select
                      aria-label="Sort alternatives"
                      value={detailSort}
                      onChange={(e) => setDetailSort(e.target.value as 'stars' | 'az')}
                      className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink focus:outline-none"
                    >
                      <option value="stars">Sort: Most stars</option>
                      <option value="az">Sort: A – Z</option>
                    </select>
                  )}
                </div>
              </div>
            </div>

            {/* Ranked Open-Source Tool Cards */}
            <div className="space-y-3.5">
              {matchingTools.length === 0 ? (
                <div className="rounded-2xl dot-border bg-surface p-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="text-[15px] font-bold text-ink">
                      {target.count > 0
                        ? `${target.count} alternatives listed on OpenAlternative for ${target.name}`
                        : `Explore open-source alternatives for ${target.name}`}
                    </div>
                    <p className="text-[12.5px] text-muted leading-relaxed">
                      Individual repository mappings for {target.name} are indexed directly on OpenAlternative, or you can search across all {tools.length.toLocaleString()} local open-source repositories.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(target.name);
                        setActiveTab('tools');
                        onNavigate('/alternatives');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] px-3.5 py-2 text-[12px] font-semibold text-white transition-colors"
                    >
                      <Search className="w-3.5 h-3.5" />
                      Search across {tools.length.toLocaleString()} Open Source Tools
                    </button>
                    <a
                      href={`https://openalternative.co/alternatives/${target.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-sunk/60 hover:bg-sunk px-3.5 py-2 text-[12px] font-semibold text-ink transition-colors"
                    >
                      View on OpenAlternative
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                    </a>
                  </div>
                </div>
              ) : (
                matchingTools.map((tool, index) => {
                const rank = index + 1;
                return (
                  <React.Fragment key={tool.slug}>
                    <article
                      id={`alt-tool-${tool.slug}`}
                      className={`row-card p-5 space-y-3.5 ${rank === 1 ? 'is-boosted' : ''}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <AltFavicon
                            src={tool.favicon}
                            url={tool.url}
                            name={tool.name}
                            sizeClass="w-10 h-10"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  rank === 1
                                    ? 'bg-[#D2F801] text-[#161616]'
                                    : 'bg-sunk border border-line text-muted'
                                }`}
                              >
                                {rank === 1 && <Crown className="w-2.5 h-2.5" />}#{rank}
                              </span>
                              <h2 className="text-[16px] font-bold text-ink">{tool.name}</h2>
                              {isAiTool(tool) && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] px-1.5 py-0.5 text-[10px] font-semibold">
                                  <Bot className="w-3 h-3" /> AI
                                </span>
                              )}
                            </div>
                            {tool.tagline && (
                              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                                {tool.tagline}
                              </p>
                            )}
                          </div>
                        </div>

                        {tool.stars > 0 && (
                          <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-line bg-sunk px-2.5 py-1 text-[12px] font-semibold text-ink tabular-nums">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            {formatStars(tool.stars)}
                          </div>
                        )}
                      </div>

                      {/* OpenAlternative Dotted-Leader Specs */}
                      <div className="space-y-1.5 pt-1 text-[11.5px]">
                        <div className="flex items-baseline gap-2">
                          <span className="text-muted shrink-0">GitHub Stars</span>
                          <span className="flex-1 border-b border-dotted border-line" />
                          <span className="font-semibold text-ink tabular-nums">
                            {formatStars(tool.stars)}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-muted shrink-0">License</span>
                          <span className="flex-1 border-b border-dotted border-line" />
                          <span className="inline-flex items-center gap-1 font-medium text-ink">
                            <Scale className="w-3 h-3 text-muted" />
                            {tool.license || 'Open Source'}
                          </span>
                        </div>
                        {tool.categories.length > 0 && (
                          <div className="flex items-baseline gap-2">
                            <span className="text-muted shrink-0">Primary Category</span>
                            <span className="flex-1 border-b border-dotted border-line" />
                            <span className="font-medium text-ink-soft truncate max-w-[210px]">
                              {tool.categories[0]}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-line">
                        <div className="flex flex-wrap gap-1.5">
                          {tool.alternativeTo
                            .filter((alt) => alt !== slug)
                            .slice(0, 3)
                            .map((alt) => {
                              const altTarget = propBySlug.get(alt);
                              return (
                                <button
                                  key={alt}
                                  type="button"
                                  onClick={() => onNavigate(`/alternatives/${alt}`)}
                                  className="rounded-md border border-line bg-sunk/60 px-2 py-0.5 text-[10.5px] text-ink-soft hover:border-[#0367FC] transition-colors"
                                >
                                  Alt to {altTarget?.name || alt}
                                </button>
                              );
                            })}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {tool.repoUrl && (
                            <a
                              href={tool.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-ink hover:bg-sunk transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              GitHub
                              <ArrowUpRight className="w-3 h-3 text-muted" />
                            </a>
                          )}
                          {tool.url && (
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] px-3 py-1.5 text-[12px] font-semibold text-white transition-colors"
                            >
                              Visit website
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>

                    {rank === 1 && (
                      <CommunityAdBanner variant="compact" badge="SPONSORED COMMUNITY" />
                    )}
                  </React.Fragment>
                );
                })
              )}
            </div>
          </div>

          {/* Right Sticky Jump Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
            <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <AltFavicon src={target.favicon} name={target.name} sizeClass="w-9 h-9" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-ink truncate">{target.name}</div>
                  <div className="text-[11px] text-muted">
                    {matchingTools.length > 0 ? matchingTools.length : target.count} open-source picks
                  </div>
                </div>
              </div>
              {target.description && (
                <p className="text-[12px] text-muted leading-relaxed line-clamp-3">
                  {target.description}
                </p>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/alternatives')}
                className="w-full h-8.5 rounded-lg border border-line bg-sunk/60 hover:bg-sunk text-[12px] font-semibold text-ink transition-colors"
              >
                Browse all {proprietary.length} targets →
              </button>
            </div>

            {/* Table of Contents Jump List */}
            {matchingTools.length > 0 && (
              <div className="rounded-2xl border border-line bg-surface p-4 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Quick Jump ({matchingTools.length})
                </div>
                <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
                  {matchingTools.map((t, idx) => (
                    <a
                      key={t.slug}
                      href={`#alt-tool-${t.slug}`}
                      className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12px] hover:bg-sunk transition-colors"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="text-[10.5px] font-bold text-muted w-5 shrink-0">
                          #{idx + 1}
                        </span>
                        <span className="font-medium text-ink truncate">{t.name}</span>
                      </span>
                      <span className="text-[10.5px] text-muted tabular-nums shrink-0">
                        ★ {formatStars(t.stars)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    );
  }

  /* ==================== MAIN LISTING ROUTE: /alternatives ==================== */
  const displayedProprietary = filteredProprietary.slice(0, visibleCount);
  const displayedTools = filteredTools.slice(0, visibleCount);

  return (
    <div className="px-3 sm:px-5 py-6 space-y-5">
      {/* Dark Charcoal + Vibrant Blue Hero matching AIRABoost Style */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-6 sm:p-7 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.85) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
              <Sparkles className="w-3 h-3" />
              OPEN SOURCE ALTERNATIVES
            </span>
            <span className="text-[11px] font-medium text-white/70 tabular-nums">
              {isLoaded ? proprietary.length : TOTAL_PROPRIETARY_COUNT} software targets ·{' '}
              {isLoaded ? tools.length : TOTAL_OPENSOURCE_COUNT} open-source tools
            </span>
          </div>

          <h1 className="text-[22px] sm:text-[26px] font-bold tracking-tight leading-tight">
            Open Source Alternatives to Popular Software
          </h1>
          <p className="text-[13px] text-white/75 max-w-2xl leading-relaxed">
            Discover vetted open-source replacements for popular AI, developer, design, and productivity tools — compare GitHub stars, licenses, and categories.
          </p>

          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveTab('proprietary')}
              className={`rounded-xl px-3.5 py-2 text-[12px] font-semibold transition-colors ${
                activeTab === 'proprietary'
                  ? 'bg-[#0367FC] text-white shadow-xs'
                  : 'bg-white/10 text-white/80 hover:bg-white/15'
              }`}
            >
              Software Targets ({filteredProprietary.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tools')}
              className={`rounded-xl px-3.5 py-2 text-[12px] font-semibold transition-colors ${
                activeTab === 'tools'
                  ? 'bg-[#0367FC] text-white shadow-xs'
                  : 'bg-white/10 text-white/80 hover:bg-white/15'
              }`}
            >
              Open Source Tools ({filteredTools.length})
            </button>
          </div>
        </div>
      </section>

      {/* OpenAlternative-Style Search + Filters Toggle + Order By Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1 flex items-center">
            <Search className="pointer-events-none absolute left-3.5 w-4 h-4 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'proprietary'
                  ? 'Search software (Claude, Notion, Figma, Cursor...)'
                  : 'Search open-source tools, licenses, or repositories...'
              }
              className="w-full h-10 rounded-xl border border-line bg-surface pl-9 pr-24 text-[13px] text-ink placeholder:text-faint focus:border-[#0367FC] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`absolute right-1.5 h-7 px-2.5 rounded-lg border text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? 'border-[#0367FC] bg-[#0367FC] text-white'
                  : 'border-line bg-sunk text-ink hover:border-line-strong'
              }`}
            >
              <Filter className="w-3 h-3" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>
          </div>

          <select
            aria-label="Order alternatives"
            value={orderBy}
            onChange={(e) => setOrderBy(e.target.value as SortOrder)}
            className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] font-medium text-ink focus:outline-none focus:border-[#0367FC]"
          >
            <option value="popular">Order by: Most popular</option>
            <option value="stars">Order by: Most stars</option>
            <option value="az">Name (A to Z)</option>
            <option value="za">Name (Z to A)</option>
          </select>
        </div>

        {/* Collections Filter Pills */}
        {activeTab === 'tools' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All Open Source' },
                { id: 'ai', label: 'AI-Native' },
                { id: 'mit', label: 'MIT Licensed' },
                { id: 'top_stars', label: '10k+ GitHub Stars' },
              ] as const
            ).map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setCollection(col.id)}
                className={`rounded-full px-3 py-1 text-[11.5px] font-medium border transition-colors ${
                  collection === col.id
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-surface border-line text-ink-soft hover:border-line-strong'
                }`}
              >
                {col.label}
              </button>
            ))}
            {(activeFilterCount > 0 || collection !== 'all' || query) && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[11.5px] font-semibold text-[#0367FC] hover:underline ml-2"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* Expandable 3-Column Searchable Checkbox Filters Panel (OpenAlternative Exact Pattern) */}
        {filtersOpen && (
          <div className="rounded-2xl border border-line bg-surface p-4 grid grid-cols-1 md:grid-cols-3 gap-3 shadow-xs">
            {/* Column 1: Alternative Target */}
            <div className="rounded-xl border border-line bg-sunk/30 p-2.5 space-y-2">
              <input
                type="text"
                value={filterAltQuery}
                onChange={(e) => setFilterAltQuery(e.target.value)}
                placeholder="Search alternative..."
                className="w-full h-8 rounded-lg border border-line bg-surface px-2.5 text-[12px] text-ink focus:outline-none"
              />
              <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                {altFilterOptions.map((opt) => (
                  <label
                    key={opt.slug}
                    className="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-surface cursor-pointer text-[12px]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={selectedAlts.includes(opt.slug)}
                        onChange={() => toggleSelection(opt.slug, setSelectedAlts)}
                        className="accent-[#0367FC] shrink-0"
                      />
                      <span className="text-ink truncate">{opt.name}</span>
                    </span>
                    <span className="text-[10.5px] text-muted tabular-nums">{opt.count}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Column 2: Category */}
            <div className="rounded-xl border border-line bg-sunk/30 p-2.5 space-y-2">
              <input
                type="text"
                value={filterCatQuery}
                onChange={(e) => setFilterCatQuery(e.target.value)}
                placeholder="Search category..."
                className="w-full h-8 rounded-lg border border-line bg-surface px-2.5 text-[12px] text-ink focus:outline-none"
              />
              <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                {catFilterOptions.map((opt) => (
                  <label
                    key={opt.name}
                    className="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-surface cursor-pointer text-[12px]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={selectedCats.includes(opt.name)}
                        onChange={() => toggleSelection(opt.name, setSelectedCats)}
                        className="accent-[#0367FC] shrink-0"
                      />
                      <span className="text-ink truncate">{opt.name}</span>
                    </span>
                    <span className="text-[10.5px] text-muted tabular-nums">{opt.count}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Column 3: License */}
            <div className="rounded-xl border border-line bg-sunk/30 p-2.5 space-y-2">
              <input
                type="text"
                value={filterLicQuery}
                onChange={(e) => setFilterLicQuery(e.target.value)}
                placeholder="Search license..."
                className="w-full h-8 rounded-lg border border-line bg-surface px-2.5 text-[12px] text-ink focus:outline-none"
              />
              <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                {licFilterOptions.map((opt) => (
                  <label
                    key={opt.name}
                    className="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-surface cursor-pointer text-[12px]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={selectedLics.includes(opt.name)}
                        onChange={() => toggleSelection(opt.name, setSelectedLics)}
                        className="accent-[#0367FC] shrink-0"
                      />
                      <span className="text-ink truncate">{opt.name}</span>
                    </span>
                    <span className="text-[10.5px] text-muted tabular-nums">{opt.count}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Inline Community Banner */}
      <CommunityAdBanner variant="compact" badge="SPONSORED" />

      {/* Main Content Grid */}
      {activeTab === 'proprietary' ? (
        displayedProprietary.length === 0 ? (
          <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2">
            <p className="text-[13.5px] font-semibold text-ink">
              No software matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="rounded-lg bg-[#0367FC] px-3.5 py-1.5 text-[12px] font-semibold text-white"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {displayedProprietary.map((item) => {
              const mappedCount = toolsByPropSlug.get(item.slug)?.length ?? 0;
              const liveCount = mappedCount > 0 ? mappedCount : item.count;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/alternatives/${item.slug}`)}
                  className="row-card relative overflow-hidden p-4 text-left flex flex-col justify-between gap-3 group"
                >
                  {item.favicon && (
                    <img
                      src={item.favicon}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 -right-5 w-24 h-24 opacity-[0.06] rotate-12"
                    />
                  )}
                  <div className="relative space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <AltFavicon src={item.favicon} name={item.name} sizeClass="w-9 h-9" />
                      <div className="min-w-0">
                        <div className="text-[14.5px] font-bold text-ink truncate group-hover:text-[#0367FC] transition-colors">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-muted">Open-source alternatives</div>
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-[12px] text-muted line-clamp-3 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="relative pt-2.5 border-t border-line flex items-center justify-between text-[11.5px]">
                    <span className="font-semibold text-ink tabular-nums">
                      {liveCount} {liveCount === 1 ? 'alternative' : 'alternatives'}
                    </span>
                    <span className="text-[#0367FC] font-semibold inline-flex items-center gap-0.5">
                      Explore <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )
      ) : displayedTools.length === 0 ? (
        <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2">
          <p className="text-[13.5px] font-semibold text-ink">
            No open-source tools match your selected filters.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="rounded-lg bg-[#0367FC] px-3.5 py-1.5 text-[12px] font-semibold text-white"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {displayedTools.map((tool) => (
            <div
              key={tool.slug}
              className="row-card p-4 flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AltFavicon src={tool.favicon} url={tool.url} name={tool.name} sizeClass="w-9 h-9" />
                    <div className="min-w-0">
                      <div className="text-[14px] font-bold text-ink truncate">{tool.name}</div>
                      {tool.categories[0] && (
                        <div className="text-[10.5px] text-muted truncate">{tool.categories[0]}</div>
                      )}
                    </div>
                  </div>
                  {isAiTool(tool) && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] px-1.5 py-0.5 text-[10px] font-semibold shrink-0">
                      <Bot className="w-3 h-3" /> AI
                    </span>
                  )}
                </div>

                {tool.tagline && (
                  <p className="text-[12px] text-ink-soft line-clamp-2 leading-relaxed">
                    {tool.tagline}
                  </p>
                )}

                {/* OpenAlternative-Style Dotted Metadata Table */}
                <div className="space-y-1.5 pt-1 text-[11px]">
                  <div className="flex items-baseline gap-2">
                    <span className="text-muted shrink-0">Stars</span>
                    <span className="flex-1 border-b border-dotted border-line" />
                    <span className="font-semibold text-ink tabular-nums inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {formatStars(tool.stars)}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-muted shrink-0">License</span>
                    <span className="flex-1 border-b border-dotted border-line" />
                    <span className="font-medium text-ink">{tool.license || 'Open Source'}</span>
                  </div>
                  {tool.alternativeTo[0] && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-muted shrink-0">Alternative to</span>
                      <span className="flex-1 border-b border-dotted border-line" />
                      <button
                        type="button"
                        onClick={() => onNavigate(`/alternatives/${tool.alternativeTo[0]}`)}
                        className="font-semibold text-[#0367FC] hover:underline truncate max-w-[130px]"
                      >
                        {propBySlug.get(tool.alternativeTo[0])?.name || tool.alternativeTo[0]}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2.5 border-t border-line">
                {tool.repoUrl && (
                  <a
                    href={tool.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-8 rounded-lg border border-line bg-surface hover:bg-sunk text-[11.5px] font-medium text-ink inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {tool.url && (
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-8 rounded-lg bg-ink text-paper hover:opacity-90 text-[11.5px] font-semibold inline-flex items-center justify-center gap-1 transition-opacity"
                  >
                    <span>Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More Pagination */}
      {((activeTab === 'proprietary' && filteredProprietary.length > visibleCount) ||
        (activeTab === 'tools' && filteredTools.length > visibleCount)) && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-full border border-line bg-surface hover:bg-sunk px-5 py-2 text-[12.5px] font-semibold text-ink transition-colors"
          >
            Load more (
            {(activeTab === 'proprietary' ? filteredProprietary.length : filteredTools.length) -
              visibleCount}{' '}
            remaining)
          </button>
        </div>
      )}
    </div>
  );
};
