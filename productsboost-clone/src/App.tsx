import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BookedAd, LaunchProduct, RoutePath, ThemeMode } from './types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES, TOTAL_ALTERN_COUNT, WEEKS_DATA } from './data/mockData';
import { TOTAL_PROPRIETARY_COUNT } from './data/openAlternativesData';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { TopHeader } from './components/TopHeader';
import { MobileNav } from './components/MobileNav';
import { MobileDrawer } from './components/MobileDrawer';
import { LaunchWeeksStrip, DailyFeedMode } from './components/LaunchWeeksStrip';
import { LaunchHeroCard } from './components/LaunchHeroCard';
import { StatsTrafficCard } from './components/StatsTrafficCard';
import { LaunchRowCard } from './components/LaunchRowCard';
import { FeaturedSpotAd } from './components/FeaturedSpotAd';
import { SearchModal } from './components/SearchModal';
import { PricingPage } from './pages/PricingPage';
import { SponsorPage } from './pages/SponsorPage';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import {
  LeaderboardPage,
  SearchPage,
  ProductDetailPage,
} from './pages/ExplorePages';
import { AlternativesPage } from './pages/AlternativesPage';
import {
  SubmitPage,
  DashboardPage,
  LoginPage,
  StaticInfoPage,
} from './pages/WorkspacePages';

const VALID_STATIC_ROUTES: RoutePath[] = [
  '/',
  '/leaderboard',
  '/categories',
  '/search',
  '/alternatives',
  '/pricing',
  '/sponsor',
  '/submit',
  '/dashboard',
  '/admin',
  '/login',
  '/about',
  '/boost-your-product',
  '/privacy',
  '/terms',
  '/cookies',
  '/refunds',
  '/contact',
];

function getTodayDateIST(): string {
  const istMs = Date.now() + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

function getInitialRoute(): RoutePath {
  const path = window.location.pathname as RoutePath;
  if (
    VALID_STATIC_ROUTES.includes(path) ||
    path.startsWith('/p/') ||
    path.startsWith('/alternatives/')
  ) {
    return path;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(getInitialRoute);
  const [feedMode, setFeedMode] = useState<DailyFeedMode>('all');
  const [todayDateKey, setTodayDateKey] = useState<string>(getTodayDateIST);
  const [releasedUntilOverride, setReleasedUntilOverride] = useState<string | null>(() => {
    try {
      return localStorage.getItem('pb_admin_released_until');
    } catch {
      return null;
    }
  });
  const [queuedDrops, setQueuedDrops] = useState<LaunchProduct[]>([]);
  const [toolsLoaded, setToolsLoaded] = useState(false);
  const baseDatasetRef = React.useRef<LaunchProduct[]>(PRODUCTS_DATA);
  const dropsDatasetRef = React.useRef<LaunchProduct[]>([]);
  const effectiveReleaseDate =
    releasedUntilOverride && releasedUntilOverride > todayDateKey
      ? releasedUntilOverride
      : todayDateKey;
  const [products, setProducts] = useState<LaunchProduct[]>(() => {
    let custom: LaunchProduct[] = [];
    let stats: Record<string, { votes: number; visits: number }> = {};
    try {
      const savedCustom = localStorage.getItem('pb_custom_launches');
      if (savedCustom) custom = JSON.parse(savedCustom);
    } catch {
      custom = [];
    }
    try {
      const savedStats = localStorage.getItem('pb_tool_stats');
      if (savedStats) stats = JSON.parse(savedStats);
    } catch {
      stats = {};
    }
    const merged = [...custom, ...PRODUCTS_DATA];
    return merged.map((p) => {
      const s = stats[p.id];
      return s ? { ...p, votes: s.votes, visits: s.visits } : p;
    });
  });
  const [votedIds, setVotedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pb_votes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pb_saved_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('pb_theme') as ThemeMode | null;
      return saved || 'light';
    } catch {
      return 'light';
    }
  });
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem('pb_user');
    } catch {
      return null;
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);
  const [selectedBoardCategory, setSelectedBoardCategory] = useState('All');
  const [pricingFilter, setPricingFilter] = useState<'All' | 'Freemium' | 'Saved'>('All');
  const [sortMode, setSortMode] = useState<'default' | 'votes' | 'az'>('default');
  const [boardQuery, setBoardQuery] = useState('');
  const [statsOpen, setStatsOpen] = useState(false);
  const [prefillSubmitUrl, setPrefillSubmitUrl] = useState('');
  const [bookedAds, setBookedAds] = useState<BookedAd[]>(() => {
    const defaultSpot1: BookedAd = {
      id: 'default-airaboost-spotlight',
      spot: 'sidebar',
      brandName: 'AIRABoost Spotlight',
      headline: 'Reach founders, developers, and makers exploring our daily AI directory.',
      url: '/sponsor',
      ctaText: 'Sponsor this spot',
      weekLabel: '7-Day Spotlight',
    };
    try {
      const saved = localStorage.getItem('pb_ads_v3');
      if (saved) {
        const parsed = JSON.parse(saved) as BookedAd[];
        return parsed.map((ad) =>
          ad.id === 'default-airaboost-spotlight' ? defaultSpot1 : ad
        );
      }
      return [defaultSpot1];
    } catch {
      return [defaultSpot1];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pb_ads_v3', JSON.stringify(bookedAds));
    } catch {
      // ignore storage error
    }
  }, [bookedAds]);

  const syncProductsForDate = React.useCallback((dateKey: string) => {
    let savedStats: Record<string, { votes: number; visits: number }> = {};
    let adminOverrides: Record<string, Partial<LaunchProduct>> = {};
    let deletedIds: string[] = [];
    try {
      const raw = localStorage.getItem('pb_tool_stats');
      if (raw) savedStats = JSON.parse(raw);
    } catch {
      savedStats = {};
    }
    try {
      const rawOv = localStorage.getItem('pb_admin_overrides');
      if (rawOv) adminOverrides = JSON.parse(rawOv);
    } catch {
      adminOverrides = {};
    }
    try {
      const rawDel = localStorage.getItem('pb_admin_deleted_ids');
      if (rawDel) deletedIds = JSON.parse(rawDel);
    } catch {
      deletedIds = [];
    }
    const deletedSet = new Set(deletedIds);

    const baseList = baseDatasetRef.current;
    const unlockedDrops = dropsDatasetRef.current
      .filter((item) => item.launchedAt && item.launchedAt <= dateKey)
      .sort((a, b) => (b.launchedAt || '').localeCompare(a.launchedAt || ''));

    // Combine newest unlocked daily drops first, then base directory, deduplicating by ID
    const seen = new Set<string>();
    const combined: LaunchProduct[] = [];
    for (const item of [...unlockedDrops, ...baseList]) {
      if (seen.has(item.id) || deletedSet.has(item.id)) continue;
      seen.add(item.id);
      combined.push(item);
    }

    setProducts((prev) => {
      const custom = prev
        .filter((p) => (p.id.startsWith('custom-') || p.id.startsWith('admin-')) && !deletedSet.has(p.id))
        .map((p) => (adminOverrides[p.id] ? { ...p, ...adminOverrides[p.id] } : p));
      const prevMap = new Map(prev.map((p) => [p.id, p]));
      const merged = combined.map((item) => {
        const existing = prevMap.get(item.id);
        const persisted = savedStats[item.id];
        const ov = adminOverrides[item.id];
        const withStats = existing
          ? { ...item, votes: existing.votes, visits: existing.visits }
          : persisted
            ? { ...item, votes: persisted.votes, visits: persisted.visits }
            : item;
        return ov ? { ...withStats, ...ov } : withStats;
      });
      return [...custom, ...merged];
    });
  }, []);

  // Keep todayDateKey synced automatically across midnight IST
  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextKey = getTodayDateIST();
      setTodayDateKey((prev) => (prev === nextKey ? prev : nextKey));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // Re-evaluate unlocked daily drops when date or manual release changes
  useEffect(() => {
    if (toolsLoaded) {
      syncProductsForDate(effectiveReleaseDate);
    }
  }, [effectiveReleaseDate, toolsLoaded, syncProductsForDate]);

  // Load base directory + 96-day scheduled diverse drops cleanly from local static JSON
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/data/altern_tools.json').then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/data/daily_drops.json').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ])
      .then(([fullList, dropsList]: [LaunchProduct[] | null, LaunchProduct[] | null]) => {
        if (!active) return;
        if (Array.isArray(fullList) && fullList.length > 0) {
          baseDatasetRef.current = fullList;
        }
        if (Array.isArray(dropsList) && dropsList.length > 0) {
          dropsDatasetRef.current = dropsList;
          setQueuedDrops(dropsList);
        }
        const savedRel = (() => {
          try {
            return localStorage.getItem('pb_admin_released_until');
          } catch {
            return null;
          }
        })();
        const todayKey = getTodayDateIST();
        const initialEffective =
          savedRel && savedRel > todayKey ? savedRel : todayKey;
        syncProductsForDate(initialEffective);
        setToolsLoaded(true);
      })
      .catch(() => {
        if (active) setToolsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [syncProductsForDate]);

  // Sync theme attribute on documentElement
  useEffect(() => {
    localStorage.setItem('pb_theme', theme);
    const apply = (dark: boolean) => {
      if (dark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };

    if (theme === 'dark') {
      apply(true);
    } else if (theme === 'light') {
      apply(false);
    } else {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      apply(mq.matches);
      const handler = (e: MediaQueryListEvent) => apply(e.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, [theme]);

  // Sync browser back/forward history
  useEffect(() => {
    const onPopState = () => setRoute(getInitialRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut & Esc handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    localStorage.setItem('pb_votes', JSON.stringify(votedIds));
  }, [votedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_saved_ids', JSON.stringify(savedIds));
    } catch {
      // ignore storage failure
    }
  }, [savedIds]);

  const navigate = (nextRoute: RoutePath) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveToolStat = (id: string, votes: number, visits: number) => {
    try {
      const raw = localStorage.getItem('pb_tool_stats');
      const stats = raw ? JSON.parse(raw) : {};
      stats[id] = { votes, visits };
      localStorage.setItem('pb_tool_stats', JSON.stringify(stats));
    } catch {
      // ignore storage failure
    }
  };

  const handleToggleVote = (id: string) => {
    const alreadyVoted = votedIds.includes(id);
    setVotedIds((prev) =>
      alreadyVoted ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextVotes = Math.max(0, p.votes + (alreadyVoted ? -1 : 1));
        saveToolStat(id, nextVotes, p.visits);
        return { ...p, votes: nextVotes };
      })
    );
  };

  const handleTrackVisit = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextVisits = p.visits + 1;
        saveToolStat(id, p.votes, nextVisits);
        return { ...p, visits: nextVisits };
      })
    );
  };

  const handleAddLaunch = (newProduct: LaunchProduct) => {
    setProducts((prev) => {
      const next = [newProduct, ...prev];
      try {
        const custom = next.filter((p) => p.id.startsWith('custom-'));
        localStorage.setItem('pb_custom_launches', JSON.stringify(custom));
      } catch {
        // ignore storage failure
      }
      return next;
    });
    setFeedMode('all');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeWeekInfo = WEEKS_DATA[8];

  const latestLaunchDate = useMemo(() => {
    const dated = products
      .map((p) => p.launchedAt)
      .filter((d): d is string => Boolean(d))
      .sort()
      .reverse();
    return dated[0] || '2026-12-05';
  }, [products]);

  const todayCount = useMemo(
    () => products.filter((p) => p.launchedAt === latestLaunchDate).length || 30,
    [products, latestLaunchDate]
  );

  const feedProducts = useMemo(() => {
    let base = products;
    if (feedMode === 'today') {
      const todayMatches = products.filter((p) => p.launchedAt === latestLaunchDate);
      base = todayMatches.length > 0 ? todayMatches : products.slice(0, 30);
    } else if (feedMode === 'freemium') {
      base = products.filter((p) =>
        (p.pricing || '').toLowerCase().includes('free')
      );
    }

    if (feedMode === 'top') {
      return [...base].sort((a, b) => {
        if (b.votes !== a.votes) return b.votes - a.votes;
        if (Boolean(b.boosted) !== Boolean(a.boosted)) return b.boosted ? 1 : -1;
        return 0;
      });
    }

    return [...base].sort((a, b) => {
      if (Boolean(b.boosted) !== Boolean(a.boosted)) return b.boosted ? 1 : -1;
      if (b.votes !== a.votes) return b.votes - a.votes;
      const dateCmp = (b.launchedAt || '').localeCompare(a.launchedAt || '');
      if (dateCmp !== 0) return dateCmp;
      return 0;
    });
  }, [products, feedMode, latestLaunchDate]);

  const totalVotes = useMemo(
    () => products.reduce((sum, p) => sum + p.votes, 0),
    [products]
  );

  const totalVisits = useMemo(
    () => products.reduce((sum, p) => sum + p.visits, 0),
    [products]
  );

  const detailSlug = route.startsWith('/p/') ? route.slice(3) : null;
  const detailProduct = detailSlug
    ? products.find((p) => p.slug === detailSlug) || null
    : null;

  const renderCenterContent = () => {
    if (detailSlug) {
      if (!detailProduct) {
        return (
          <div className="px-4 sm:px-6 py-10 max-w-2xl">
            <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-3">
              {!toolsLoaded ? (
                <p className="text-[13px] text-muted">Loading product details...</p>
              ) : (
                <>
                  <h1 className="text-[18px] font-bold text-ink">Product not found</h1>
                  <p className="text-[13px] text-muted">
                    No product matched &ldquo;{detailSlug}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="rounded-lg bg-ink text-paper px-4 py-2 text-[12.5px] font-semibold"
                  >
                    Back to daily directory
                  </button>
                </>
              )}
            </div>
          </div>
        );
      }
      return (
        <ProductDetailPage
          product={detailProduct}
          allProducts={products}
          votedIds={votedIds}
          savedIds={savedIds}
          hasVoted={votedIds.includes(detailProduct.id)}
          isSaved={savedIds.includes(detailProduct.id)}
          onToggleVote={handleToggleVote}
          onToggleSave={handleToggleSave}
          onTrackVisit={handleTrackVisit}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/alternatives' || route.startsWith('/alternatives/')) {
      return <AlternativesPage currentRoute={route} onNavigate={navigate} />;
    }

    switch (route) {
      case '/leaderboard':
        return (
          <LeaderboardPage
            products={products}
            votedIds={votedIds}
            savedIds={savedIds}
            onToggleVote={handleToggleVote}
            onToggleSave={handleToggleSave}
            onTrackVisit={handleTrackVisit}
            onNavigate={navigate}
          />
        );
      case '/categories':
      case '/search':
        return <SearchPage products={products} onNavigate={navigate} />;
      case '/pricing':
        return <PricingPage onNavigate={navigate} />;
      case '/sponsor':
        return (
          <SponsorPage
            openSidebarSlots={Math.max(
              0,
              4 - bookedAds.filter((a) => a.spot === 'sidebar').length
            )}
            onNavigate={navigate}
            onBookAd={(ad) => setBookedAds((prev) => [ad, ...prev])}
          />
        );
      case '/submit':
        return (
          <SubmitPage
            onNavigate={navigate}
            userEmail={userEmail}
            onAddLaunch={handleAddLaunch}
            initialUrl={prefillSubmitUrl}
          />
        );
      case '/dashboard':
        return (
          <DashboardPage
            products={products}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            userEmail={userEmail}
            onNavigate={navigate}
          />
        );
      case '/admin':
        return (
          <AdminPage
            products={products}
            queuedDrops={queuedDrops}
            bookedAds={bookedAds}
            categories={PRODUCT_CATEGORIES}
            releasedUntil={effectiveReleaseDate}
            onAddTool={(newTool) => {
              setProducts((prev) => {
                const next = [newTool, ...prev];
                try {
                  const custom = next.filter(
                    (p) => p.id.startsWith('custom-') || p.id.startsWith('admin-')
                  );
                  localStorage.setItem('pb_custom_launches', JSON.stringify(custom));
                } catch {
                  // ignore storage failure
                }
                return next;
              });
            }}
            onUpdateTool={(id, patch) => {
              try {
                const raw = localStorage.getItem('pb_admin_overrides');
                const ov = raw ? JSON.parse(raw) : {};
                ov[id] = { ...(ov[id] || {}), ...patch };
                localStorage.setItem('pb_admin_overrides', JSON.stringify(ov));
              } catch {
                // ignore
              }
              setProducts((prev) =>
                prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
              );
            }}
            onDeleteTool={(id) => {
              try {
                const raw = localStorage.getItem('pb_admin_deleted_ids');
                const del: string[] = raw ? JSON.parse(raw) : [];
                if (!del.includes(id)) {
                  del.push(id);
                  localStorage.setItem('pb_admin_deleted_ids', JSON.stringify(del));
                }
              } catch {
                // ignore
              }
              setProducts((prev) => prev.filter((p) => p.id !== id));
            }}
            onReleaseNextBatch={() => {
              const futureDates = Array.from(
                new Set(
                  dropsDatasetRef.current
                    .map((d) => d.launchedAt)
                    .filter((d): d is string => Boolean(d) && d > effectiveReleaseDate)
                )
              ).sort();
              const nextDate = futureDates[0];
              if (!nextDate) return null;
              const count = dropsDatasetRef.current.filter(
                (d) => d.launchedAt === nextDate
              ).length;
              try {
                localStorage.setItem('pb_admin_released_until', nextDate);
              } catch {
                // ignore
              }
              setReleasedUntilOverride(nextDate);
              return { date: nextDate, count };
            }}
            onAddAd={(ad) => setBookedAds((prev) => [ad, ...prev])}
            onRemoveAd={(id) =>
              setBookedAds((prev) => prev.filter((ad) => ad.id !== id))
            }
            onResetAdmin={() => {
              try {
                localStorage.removeItem('pb_admin_overrides');
                localStorage.removeItem('pb_admin_deleted_ids');
                localStorage.removeItem('pb_admin_released_until');
              } catch {
                // ignore
              }
              setReleasedUntilOverride(null);
              syncProductsForDate(getTodayDateIST());
            }}
            onNavigate={navigate}
          />
        );
      case '/login':
        return (
          <LoginPage
            userEmail={userEmail}
            onSignIn={(email) => {
              setUserEmail(email);
              localStorage.setItem('pb_user', email);
            }}
            onSignOut={() => {
              setUserEmail(null);
              localStorage.removeItem('pb_user');
            }}
            onNavigate={navigate}
          />
        );
      case '/about':
        return (
          <AboutPage
            totalProducts={Math.max(products.length, TOTAL_ALTERN_COUNT)}
            totalCategories={PRODUCT_CATEGORIES.length - 1}
            totalAlternatives={TOTAL_PROPRIETARY_COUNT}
            onNavigate={navigate}
          />
        );
      case '/boost-your-product':
        return <PricingPage onNavigate={navigate} />;
      case '/privacy':
      case '/terms':
      case '/cookies':
      case '/refunds':
      case '/contact':
        return (
          <StaticInfoPage
            title={route.slice(1).charAt(0).toUpperCase() + route.slice(2)}
            subtitle="AIRABoost Legal & Support Information"
            body={[
              'AIRABoost collects only minimal operational analytics and account details needed to run our daily AI directory and sponsorship bookings.',
              'All featured boost listings and 7-day ad placements are one-time purchases processed securely via Stripe. For support or refund inquiries, reach out to support@airaboost.com.',
            ]}
            onNavigate={navigate}
          />
        );
      case '/':
      default:
        return (
          <>
            <LaunchWeeksStrip
              activeMode={feedMode}
              onSelectMode={(mode) => {
                setFeedMode(mode);
                setVisibleCount(30);
              }}
              totalCount={Math.max(products.length, TOTAL_ALTERN_COUNT)}
              todayCount={todayCount}
              latestDate={latestLaunchDate}
            />

            <div className="px-3 sm:px-5 pt-4 pb-10 space-y-5">
              {/* Launch Hero Card */}
              <LaunchHeroCard
                totalProducts={Math.max(products.length, TOTAL_ALTERN_COUNT)}
                totalCategories={PRODUCT_CATEGORIES.length - 1}
                totalAlternatives={TOTAL_PROPRIETARY_COUNT}
                statsOpen={statsOpen}
                onToggleStats={() => setStatsOpen((v) => !v)}
                onQuickLaunch={(typedUrl) => {
                  setPrefillSubmitUrl(typedUrl);
                  navigate('/submit');
                }}
              />

              {/* Expandable Stats Summary Card */}
              {statsOpen && (
                <StatsTrafficCard
                  weekInfo={activeWeekInfo}
                  totalVotes={totalVotes}
                  totalProducts={Math.max(products.length, TOTAL_ALTERN_COUNT)}
                  totalVisits={totalVisits}
                  totalCategories={PRODUCT_CATEGORIES.length - 1}
                />
              )}

              {/* Inline Directory Search Bar */}
              <div className="relative flex items-center">
                <Search className="pointer-events-none w-4 h-4 text-muted absolute left-3.5" />
                <input
                  type="text"
                  value={boardQuery}
                  onChange={(e) => {
                    setBoardQuery(e.target.value);
                    setVisibleCount(30);
                  }}
                  placeholder={`Search ${Math.max(products.length, TOTAL_ALTERN_COUNT).toLocaleString()} AI tools, categories, or domains…`}
                  className="w-full h-11 rounded-xl border border-line bg-surface pl-10 pr-24 text-[13.5px] text-ink placeholder:text-faint focus:border-line-strong focus:outline-none shadow-2xs"
                />
                <div className="absolute right-2.5 flex items-center gap-1.5">
                  {boardQuery && (
                    <button
                      type="button"
                      onClick={() => setBoardQuery('')}
                      aria-label="Clear search"
                      className="p-1 rounded-md text-muted hover:text-ink hover:bg-sunk"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    title="Open full quick search"
                    className="hidden sm:inline-block rounded-md bg-sunk border border-line px-2 py-0.5 text-[10.5px] font-mono font-medium text-muted hover:text-ink transition-colors"
                  >
                    Ctrl K
                  </button>
                </div>
              </div>

              {/* Category quick filter */}
              {feedProducts.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {Array.from(
                    new Set([
                      ...PRODUCT_CATEGORIES.slice(0, 14),
                      ...(selectedBoardCategory !== 'All' ? [selectedBoardCategory] : []),
                    ])
                  ).map((cat) => {
                    const active = selectedBoardCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSelectedBoardCategory(cat);
                          setVisibleCount(30);
                        }}
                        className={`rounded-full px-3 py-1 text-[11.5px] font-medium border whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-surface border-line text-ink-soft hover:border-line-strong hover:text-ink'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => navigate('/categories')}
                    className="rounded-full px-3 py-1 text-[11.5px] font-medium border border-dashed border-line-strong text-muted hover:text-ink whitespace-nowrap"
                  >
                    All {PRODUCT_CATEGORIES.length - 1} categories →
                  </button>
                </div>
              )}

              {/* Filter & Sort Bar */}
              {feedProducts.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: 'All' as const, label: 'All tools' },
                      { id: 'Freemium' as const, label: 'Freemium' },
                      { id: 'Saved' as const, label: `Saved (${savedIds.length})` },
                    ].map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          setPricingFilter(tier.id);
                          setVisibleCount(30);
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
                    aria-label="Sort week products"
                    value={sortMode}
                    onChange={(e) =>
                      setSortMode(e.target.value as 'default' | 'votes' | 'az')
                    }
                    className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink focus:outline-none"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="votes">Sort: Most upvoted</option>
                    <option value="az">Sort: A – Z</option>
                  </select>
                </div>
              )}

              {/* Product Launch Feed with Inline Featured Ad after Rank #3 */}
              {feedProducts.length > 0 ? (
                (() => {
                  const q = boardQuery.trim().toLowerCase();
                  const searchedList = q
                    ? feedProducts.filter(
                        (p) =>
                          p.name.toLowerCase().includes(q) ||
                          p.tagline.toLowerCase().includes(q) ||
                          p.category.toLowerCase().includes(q) ||
                          p.domain.toLowerCase().includes(q)
                      )
                    : feedProducts;
                  const categoryList =
                    selectedBoardCategory === 'All'
                      ? searchedList
                      : searchedList.filter(
                          (p) =>
                            p.category === selectedBoardCategory ||
                            p.tags?.includes(selectedBoardCategory)
                        );
                  const pricingList =
                    pricingFilter === 'All'
                      ? categoryList
                      : pricingFilter === 'Freemium'
                        ? categoryList.filter((p) =>
                            (p.pricing || '').toLowerCase().includes('freemium')
                          )
                        : categoryList.filter((p) => savedIds.includes(p.id));
                  const displayList =
                    sortMode === 'votes'
                      ? [...pricingList].sort((a, b) => b.votes - a.votes)
                      : sortMode === 'az'
                        ? [...pricingList].sort((a, b) => a.name.localeCompare(b.name))
                        : pricingList;
                  const pagedList = displayList.slice(0, visibleCount);
                  const showFeedAd =
                    !q &&
                    selectedBoardCategory === 'All' &&
                    pricingFilter === 'All';
                  if (displayList.length === 0) {
                    return (
                      <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2.5">
                        <div className="text-[14px] font-semibold text-ink">
                          No tools match this filter
                        </div>
                        <p className="text-[12.5px] text-muted">
                          {pricingFilter === 'Saved'
                            ? 'Bookmark any tool card first, or reset filters to view all tools.'
                            : 'Try another keyword, category, or reset active filters.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setBoardQuery('');
                            setSelectedBoardCategory('All');
                            setPricingFilter('All');
                            setVisibleCount(30);
                          }}
                          className="rounded-lg bg-ink text-paper px-3.5 py-1.5 text-[12px] font-semibold"
                        >
                          Reset filters
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div className="space-y-4">
                      <ol className="space-y-3">
                        {pagedList.map((product, idx) => {
                          const rank = idx + 1;
                          return (
                            <React.Fragment key={product.id}>
                              <LaunchRowCard
                                product={product}
                                rank={rank}
                                hasVoted={votedIds.includes(product.id)}
                                isSaved={savedIds.includes(product.id)}
                                onToggleVote={handleToggleVote}
                                onToggleSave={handleToggleSave}
                                onNavigate={navigate}
                                onTrackVisit={handleTrackVisit}
                                onSelectCategory={(cat) => {
                                  setSelectedBoardCategory(cat);
                                  setVisibleCount(30);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                              />
                              {showFeedAd && rank === 3 && (
                                <FeaturedSpotAd
                                  onNavigate={navigate}
                                  activeAd={bookedAds.find((a) => a.spot === 'featured')}
                                />
                              )}
                            </React.Fragment>
                          );
                        })}
                        {showFeedAd && pagedList.length < 3 && (
                          <FeaturedSpotAd
                            onNavigate={navigate}
                            activeAd={bookedAds.find((a) => a.spot === 'featured')}
                          />
                        )}
                      </ol>

                      {displayList.length > visibleCount && (
                        <div className="flex justify-center pt-2">
                          <button
                            type="button"
                            onClick={() => setVisibleCount((c) => c + 30)}
                            className="rounded-full border border-line bg-surface hover:bg-sunk px-5 py-2.5 text-[12.5px] font-semibold text-ink transition-colors shadow-2xs"
                          >
                            Load more tools ({displayList.length - visibleCount} remaining)
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="rounded-2xl dot-border bg-surface p-8 text-center space-y-2">
                  <div className="text-[14px] font-semibold text-ink">
                    No tools listed yet
                  </div>
                  <p className="text-[12.5px] text-muted">
                    Add your tools or submit a new AI product now.
                  </p>
                  <div className="pt-2 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('/submit')}
                      className="rounded-lg bg-[#0367FC] text-white px-3.5 py-1.5 text-[12px] font-semibold"
                    >
                      + Submit tool
                    </button>
                  </div>
                </div>
              )}

              {/* Mobile embedded right sidebar */}
              <RightSidebar
                onNavigate={navigate}
                embedded
                sidebarAds={bookedAds.filter((a) => a.spot === 'sidebar')}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="app-bg min-h-dvh pb-16 lg:pb-0 overflow-x-clip">
      <div className="max-w-[1320px] mx-auto flex min-h-dvh w-full">
        {/* Column 1: Left Sidebar */}
        <LeftSidebar
          currentRoute={route}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
          theme={theme}
          onChangeTheme={setTheme}
        />

        {/* Column 2: Center Main Content */}
        <main className="flex-1 min-w-0 w-full flex flex-col">
          <TopHeader
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenMenu={() => setDrawerOpen(true)}
            theme={theme}
            onChangeTheme={setTheme}
            userEmail={userEmail}
            onSignOut={() => {
              setUserEmail(null);
              localStorage.removeItem('pb_user');
            }}
          />
          <div className="flex-1">{renderCenterContent()}</div>
        </main>

        {/* Column 3: Right Sidebar */}
        <RightSidebar
          onNavigate={navigate}
          sidebarAds={bookedAds.filter((a) => a.spot === 'sidebar')}
        />
      </div>

      {/* Mobile Bottom Nav */}
      <MobileNav currentRoute={route} onNavigate={navigate} />

      {/* Mobile Full Drawer Menu */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentRoute={route}
        onNavigate={navigate}
        theme={theme}
        onChangeTheme={setTheme}
      />

      {/* Quick Search Modal (Ctrl K) */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={products}
        onNavigate={navigate}
      />
    </div>
  );
}
