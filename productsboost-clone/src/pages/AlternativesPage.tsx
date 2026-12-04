import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Scale,
  Search,
  Shuffle,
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

interface AlternativesPageProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const PAGE_SIZE = 36;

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
        className={`${sizeClass} shrink-0 rounded-lg border border-line bg-sunk flex items-center justify-center font-semibold text-ink-soft ${textClass}`}
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-lg border border-line bg-sunk p-1.5 flex items-center justify-center overflow-hidden`}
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

export const AlternativesPage: React.FC<AlternativesPageProps> = ({
  currentRoute,
  onNavigate,
}) => {
  const [proprietary, setProprietary] = useState<ProprietaryTarget[]>(
    INITIAL_PROPRIETARY_TARGETS
  );
  const [tools, setTools] = useState<OpenSourceAltTool[]>(INITIAL_OPENSOURCE_TOOLS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'proprietary' | 'tools'>('proprietary');
  const [selectedLicense, setSelectedLicense] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [detailSort, setDetailSort] = useState<'stars' | 'az'>('stars');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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
  }, [query, activeTab, selectedLicense, selectedCategory, currentRoute]);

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
        if (list) {
          list.push(t);
        } else {
          map.set(altSlug, [t]);
        }
      }
    }
    for (const [, list] of map) {
      list.sort((a, b) => b.stars - a.stars);
    }
    return map;
  }, [tools]);

  const topLicenses = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      if (t.license) {
        counts.set(t.license, (counts.get(t.license) || 0) + 1);
      }
    }
    return [
      'All',
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 7)
        .map(([lic]) => lic),
    ];
  }, [tools]);

  const topCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of tools) {
      for (const c of t.categories) {
        counts.set(c, (counts.get(c) || 0) + 1);
      }
    }
    return [
      'All',
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([cat]) => cat),
    ];
  }, [tools]);

  const filteredProprietary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return proprietary;
    return proprietary.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
    );
  }, [proprietary, query]);

  const sortedAndFilteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = tools.filter((t) => {
      if (selectedLicense !== 'All' && t.license !== selectedLicense) return false;
      if (selectedCategory !== 'All' && !t.categories.includes(selectedCategory)) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.license.toLowerCase().includes(q) ||
        t.categories.some((c) => c.toLowerCase().includes(q)) ||
        t.alternativeTo.some((a) => a.toLowerCase().includes(q))
      );
    });
    return [...list].sort((a, b) => b.stars - a.stars);
  }, [tools, query, selectedLicense, selectedCategory]);

  // Detail route: /alternatives/:slug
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
              <p className="text-[13px] text-muted">
                Loading open source alternatives...
              </p>
            ) : (
              <>
                <h2 className="text-base font-semibold text-ink">
                  Alternative not found
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/alternatives')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-paper"
                >
                  Browse all alternatives
                </button>
              </>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="px-4 sm:px-6 py-7 space-y-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('/alternatives')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Alternatives
          </button>
          <span className="text-[12px] text-muted">
            {matchingTools.length || target.count} open source options
          </span>
        </div>

        {/* Proprietary header card */}
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6">
          {target.favicon && (
            <img
              src={target.favicon}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rotate-12 opacity-[0.04]"
            />
          )}
          <div className="relative flex items-start gap-4">
            <AltFavicon
              src={target.favicon}
              name={target.name}
              sizeClass="w-12 h-12"
              textClass="text-sm"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                Open Source {target.name} Alternatives
              </h1>
              {target.description && (
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  {target.description}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-ink-soft">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-sunk px-2.5 py-1 font-medium">
                  <Shuffle className="w-3.5 h-3.5" />
                  {matchingTools.length || target.count} alternatives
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
        </div>

        {/* Matched Open Source Tools */}
        {matchingTools.length === 0 ? (
          <div className="rounded-2xl dot-border bg-surface p-6 text-center text-[13px] text-muted">
            {isLoaded
              ? `No open source tools mapped to ${target.name} in the loaded dataset.`
              : 'Loading open source tools...'}
          </div>
        ) : (
          <div className="space-y-3">
            {matchingTools.map((tool) => (
              <div
                key={tool.slug}
                className="row-card p-5"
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
                        <h2 className="text-[16px] font-semibold text-ink">
                          {tool.name}
                        </h2>
                        {tool.license && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-line bg-sunk px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                            <Scale className="w-3 h-3" />
                            {tool.license}
                          </span>
                        )}
                      </div>
                      {tool.tagline && (
                        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                          {tool.tagline}
                        </p>
                      )}
                    </div>
                  </div>

                  {tool.stars > 0 && (
                    <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-line bg-sunk px-2.5 py-1 text-[12px] font-semibold text-ink tabular-nums">
                      <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                      {formatStars(tool.stars)}
                    </div>
                  )}
                </div>

                {(tool.categories.length > 0 || tool.alternativeTo.length > 0) && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    {tool.categories.slice(0, 4).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md bg-sunk px-2 py-0.5 text-[11px] text-muted"
                      >
                        {cat}
                      </span>
                    ))}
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
                            className="rounded-md border border-line px-2 py-0.5 text-[11px] text-ink-soft hover:border-line-strong transition-colors"
                          >
                            Alt to {altTarget?.name || alt}
                          </button>
                        );
                      })}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-line">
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
                      className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12px] font-semibold text-paper hover:opacity-90 transition-opacity"
                    >
                      Visit website
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Listing view: /alternatives
  const displayedProprietary = filteredProprietary.slice(0, visibleCount);
  const displayedTools = sortedAndFilteredTools.slice(0, visibleCount);

  return (
    <div className="px-4 sm:px-6 py-7 space-y-5">
      {/* OpenAlternative Hero Header */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-[22px] font-bold tracking-tight text-ink">
            Browse Open Source Software Alternatives
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-sunk px-2.5 py-0.5 text-[11px] font-medium text-muted">
            {isLoaded ? proprietary.length : TOTAL_PROPRIETARY_COUNT} software targets
          </span>
        </div>
        <p className="text-[13px] leading-relaxed text-muted">
          Discover open source alternatives to popular proprietary software.
        </p>
      </div>

      {/* Search + Mode Switch */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              activeTab === 'proprietary'
                ? 'Search proprietary software (Notion, Claude, Figma...)'
                : 'Search open source tools by name, license, or category...'
            }
            className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-9 text-[13px] text-ink placeholder:text-faint focus:border-line-strong focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-ink"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="inline-flex rounded-xl border border-line bg-sunk p-1 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('proprietary')}
            className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
              activeTab === 'proprietary'
                ? 'bg-surface text-ink shadow-2xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            Alternatives ({isLoaded ? proprietary.length : TOTAL_PROPRIETARY_COUNT})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
              activeTab === 'tools'
                ? 'bg-surface text-ink shadow-2xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            Open Source Tools ({isLoaded ? tools.length : TOTAL_OPENSOURCE_COUNT})
          </button>
        </div>
      </div>

      {/* Category & License Filters when browsing Open Source Tools */}
      {activeTab === 'tools' && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {topCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-[11.5px] font-medium border whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-surface border-line text-ink-soft hover:border-line-strong'
                }`}
              >
                {cat === 'All' ? 'All categories' : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] text-muted mr-1">
              <Scale className="w-3 h-3" />
              License:
            </span>
            {topLicenses.map((lic) => (
              <button
                key={lic}
                type="button"
                onClick={() => setSelectedLicense(lic)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium border transition-colors ${
                  selectedLicense === lic
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-surface border-line text-ink-soft hover:border-line-strong'
                }`}
              >
                {lic}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Proprietary Alternatives Grid (OpenAlternative exact card style) */}
      {activeTab === 'proprietary' ? (
        <>
          {displayedProprietary.length === 0 ? (
            <div className="rounded-2xl dot-border bg-surface p-8 text-center text-[13px] text-muted">
              No matching proprietary software found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {displayedProprietary.map((item) => {
                const loadedCount = toolsByPropSlug.get(item.slug)?.length;
                const altCount = item.count || loadedCount || item.matchedCount;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate(`/alternatives/${item.slug}`)}
                    className="group row-card relative flex flex-col justify-between overflow-hidden p-5 text-left"
                  >
                    {item.favicon && (
                      <img
                        src={item.favicon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rotate-12 opacity-[0.04] transition-opacity group-hover:opacity-[0.08]"
                      />
                    )}

                    <div className="relative">
                      <div className="flex items-center gap-3">
                        <AltFavicon src={item.favicon} name={item.name} sizeClass="w-9 h-9" />
                        <h3 className="text-[15px] font-semibold text-ink truncate">
                          {item.name}
                        </h3>
                      </div>

                      {item.description && (
                        <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="relative mt-4 flex items-center justify-between pt-3 border-t border-line text-[12px] font-medium text-ink-soft">
                      <span>
                        {altCount} {altCount === 1 ? 'alternative' : 'alternatives'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {visibleCount < filteredProprietary.length && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink hover:border-line-strong hover:bg-sunk transition-colors"
              >
                Load more alternatives ({filteredProprietary.length - visibleCount} remaining)
              </button>
              <span className="text-[11.5px] text-muted">
                Showing {displayedProprietary.length} of {filteredProprietary.length}
              </span>
            </div>
          )}
        </>
      ) : (
        /* Open Source Tools Directory Tab */
        <>
          {displayedTools.length === 0 ? (
            <div className="rounded-2xl dot-border bg-surface p-8 text-center text-[13px] text-muted">
              No matching open source tools found.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {displayedTools.map((tool) => (
                <div
                  key={tool.slug}
                  className="row-card flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AltFavicon
                          src={tool.favicon}
                          url={tool.url}
                          name={tool.name}
                          sizeClass="w-9 h-9"
                        />
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-semibold text-ink truncate">
                            {tool.name}
                          </h3>
                          {tool.license && (
                            <span className="text-[11px] text-muted">
                              {tool.license}
                            </span>
                          )}
                        </div>
                      </div>
                      {tool.stars > 0 && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-sunk px-2 py-0.5 text-[11.5px] font-semibold text-ink tabular-nums">
                          <Star className="w-3 h-3 text-gold fill-gold" />
                          {formatStars(tool.stars)}
                        </span>
                      )}
                    </div>

                    {tool.tagline && (
                      <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted">
                        {tool.tagline}
                      </p>
                    )}

                    {tool.alternativeTo.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {tool.alternativeTo.slice(0, 3).map((alt) => {
                          const altTarget = propBySlug.get(alt);
                          return (
                            <button
                              key={alt}
                              type="button"
                              onClick={() => onNavigate(`/alternatives/${alt}`)}
                              className="rounded-md border border-line bg-sunk px-2 py-0.5 text-[11px] text-ink-soft hover:border-line-strong transition-colors"
                            >
                              {altTarget?.name || alt} alternative
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-line">
                    {tool.repoUrl && (
                      <a
                        href={tool.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1 text-[11.5px] font-medium text-ink hover:bg-sunk transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {tool.url && (
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-ink px-2.5 py-1 text-[11.5px] font-semibold text-paper hover:opacity-90 transition-opacity"
                      >
                        Website
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {visibleCount < sortedAndFilteredTools.length && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink hover:border-line-strong hover:bg-sunk transition-colors"
              >
                Load more tools ({sortedAndFilteredTools.length - visibleCount} remaining)
              </button>
              <span className="text-[11.5px] text-muted">
                Showing {displayedTools.length} of {sortedAndFilteredTools.length}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
