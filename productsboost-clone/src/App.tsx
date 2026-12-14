import React, { useEffect, useMemo, useState } from 'react';
import { GitCompare, Layers, Search, X } from 'lucide-react';
import {
  AuditLogEntry,
  BookedAd,
  LaunchProduct,
  NewsletterSubscriber,
  PaymentRecord,
  RegisteredUser,
  RoutePath,
  SearchLogEntry,
  SiteSettings,
  ThemeMode,
  ToolReview,
} from './types';
import {
  clearStoredAuthToken,
  isSupabaseConfigured,
  supabaseDeleteRow,
  supabaseFetchTable,
  supabaseSignIn,
  supabaseSignUp,
  supabaseUpdateRow,
  supabaseUpsertRow,
} from './lib/supabase';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES, TOTAL_ALTERN_COUNT, WEEKS_DATA } from './data/mockData';
import { DEMO_SAMPLE_ADS } from './data/demoAds';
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
import { CommunityAdBanner } from './components/CommunityAdBanner';
import { FloatingSponsorAd } from './components/FloatingSponsorAd';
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
import {
  ToolComparePage,
  AiStacksPage,
} from './pages/CompareAndStacksPages';
import { AlternativesPage } from './pages/AlternativesPage';
import { ClaudeSkillsPage } from './pages/ClaudeSkillsPage';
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
  '/stacks',
  '/compare',
  '/search',
  '/alternatives',
  '/skills',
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
  const cloudToolsRef = React.useRef<LaunchProduct[]>([]);
  const effectiveReleaseDate =
    releasedUntilOverride && releasedUntilOverride > todayDateKey
      ? releasedUntilOverride
      : todayDateKey;
  const effectiveReleaseDateRef = React.useRef<string>(effectiveReleaseDate);
  effectiveReleaseDateRef.current = effectiveReleaseDate;
  const [products, setProducts] = useState<LaunchProduct[]>(() => {
    let custom: LaunchProduct[] = [];
    let stats: Record<string, { votes: number; visits: number }> = {};
    let overrides: Record<string, Partial<LaunchProduct>> = {};
    let deletedSet = new Set<string>();
    try {
      // One-time refresh of stale cached tool stats so updated 0-25 varied votes take effect
      const seedVer = localStorage.getItem('pb_stats_seed_version');
      if (seedVer !== 'v4_0_25') {
        localStorage.removeItem('pb_tool_stats');
        localStorage.setItem('pb_stats_seed_version', 'v4_0_25');
      }
    } catch {
      // ignore
    }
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
    try {
      const savedOv = localStorage.getItem('pb_admin_overrides');
      if (savedOv) overrides = JSON.parse(savedOv);
    } catch {
      overrides = {};
    }
    try {
      const savedDel = localStorage.getItem('pb_admin_deleted_ids');
      if (savedDel) deletedSet = new Set(JSON.parse(savedDel));
    } catch {
      deletedSet = new Set();
    }
    const merged = [...custom, ...PRODUCTS_DATA].filter((p) => !deletedSet.has(p.id));
    return merged.map((p) => {
      const s = stats[p.id];
      const ov = overrides[p.id];
      const withStats = s ? { ...p, votes: s.votes, visits: s.visits } : p;
      return ov ? { ...withStats, ...ov } : withStats;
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
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pb_compare_ids_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [reviews, setReviews] = useState<ToolReview[]>(() => {
    try {
      const saved = localStorage.getItem('pb_tool_reviews_v1');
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
    try {
      const saved = localStorage.getItem('pb_ads_v5');
      if (saved !== null) {
        const parsed = JSON.parse(saved) as BookedAd[];
        if (Array.isArray(parsed)) {
          // One-time sync so older browser storage also includes new default subpage/floating demo slots unless deleted
          const migrated = localStorage.getItem('pb_ads_migrated_v2');
          if (!migrated) {
            const delSet = new Set<string>(
              JSON.parse(localStorage.getItem('pb_admin_deleted_ad_ids') || '[]')
            );
            const existingIds = new Set(parsed.map((a) => a.id));
            const extras = DEMO_SAMPLE_ADS.filter(
              (d) => !existingIds.has(d.id) && !delSet.has(d.id)
            );
            localStorage.setItem('pb_ads_migrated_v2', '1');
            return [...parsed, ...extras];
          }
          return parsed;
        }
      }
      return DEMO_SAMPLE_ADS;
    } catch {
      return DEMO_SAMPLE_ADS;
    }
  });

  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(() => {
    try {
      const raw = localStorage.getItem('pb_registered_users_v1');
      if (raw) return JSON.parse(raw) as RegisteredUser[];
    } catch {
      // ignore
    }
    return [
      {
        id: 'owner-deep',
        name: 'Deep Kumar (Owner)',
        email: 'deepkumarnandvana8134@gmail.com',
        role: 'admin',
        status: 'active',
        joinedAt: '2026-12-01T00:00:00Z',
        lastActiveAt: new Date().toISOString(),
        launchesCount: 0,
        provider: 'local',
      },
    ];
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    try {
      const raw = localStorage.getItem('pb_payments_v1');
      return raw ? (JSON.parse(raw) as PaymentRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() => {
    try {
      const raw = localStorage.getItem('pb_subscribers_v1');
      return raw ? (JSON.parse(raw) as NewsletterSubscriber[]) : [];
    } catch {
      return [];
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem('pb_audit_logs_v1');
      return raw ? (JSON.parse(raw) as AuditLogEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [searchLogs, setSearchLogs] = useState<SearchLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem('pb_search_logs_v1');
      return raw ? (JSON.parse(raw) as SearchLogEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const defaults: SiteSettings = {
      boostPriceUsd: 4.99,
      featuredAdPriceUsd: 10,
      sidebarAdPriceUsd: 5,
      floatingAdPriceUsd: 10,
      subpageAdPriceUsd: 5,
      dailyDropSize: 30,
      autoApproveSubmissions: false,
      maintenanceBanner: '',
    };
    try {
      const raw = localStorage.getItem('pb_site_settings_v2');
      return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<SiteSettings>) } : defaults;
    } catch {
      return defaults;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pb_registered_users_v1', JSON.stringify(registeredUsers));
    } catch {
      // ignore
    }
  }, [registeredUsers]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_payments_v1', JSON.stringify(payments));
    } catch {
      // ignore
    }
  }, [payments]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_subscribers_v1', JSON.stringify(subscribers));
    } catch {
      // ignore
    }
  }, [subscribers]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_audit_logs_v1', JSON.stringify(auditLogs));
    } catch {
      // ignore
    }
  }, [auditLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_search_logs_v1', JSON.stringify(searchLogs));
    } catch {
      // ignore
    }
  }, [searchLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_site_settings_v2', JSON.stringify(siteSettings));
    } catch {
      // ignore
    }
  }, [siteSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_ads_v5', JSON.stringify(bookedAds));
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
    const cloudList = cloudToolsRef.current;
    const unlockedDrops = dropsDatasetRef.current
      .filter((item) => item.launchedAt && item.launchedAt <= dateKey)
      .sort((a, b) => (b.launchedAt || '').localeCompare(a.launchedAt || ''));

    // Combine cloud tools + newest unlocked daily drops + base directory, deduplicating by ID
    const seen = new Set<string>();
    const combined: LaunchProduct[] = [];
    for (const item of [...cloudList, ...unlockedDrops, ...baseList]) {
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
      fetch('/data/altern_tools.json', { cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch('/data/daily_drops.json', { cache: 'no-cache' })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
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

  useEffect(() => {
    try {
      localStorage.setItem('pb_compare_ids_v1', JSON.stringify(compareIds));
    } catch {
      // ignore storage failure
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem('pb_tool_reviews_v1', JSON.stringify(reviews));
    } catch {
      // ignore storage failure
    }
  }, [reviews]);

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

  const appendAuditLog = React.useCallback(
    (action: string, target: string, details: string, actor = 'deepkumarnandvana8134@gmail.com') => {
      const entry: AuditLogEntry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actorEmail: actor,
        action,
        target,
        details,
        createdAt: new Date().toISOString(),
      };
      setAuditLogs((prev) => [entry, ...prev].slice(0, 250));
      void supabaseUpsertRow('audit_logs', {
        id: entry.id,
        actor_email: entry.actorEmail,
        action: entry.action,
        target: entry.target,
        details: entry.details,
        created_at: entry.createdAt,
      });
    },
    []
  );

  const syncFromCloud = React.useCallback(async () => {
    if (!isSupabaseConfigured()) return false;
    const [profilesRows, subRows, payRows, adRows, logRows, settingsRows, toolRows] =
      await Promise.all([
        supabaseFetchTable<Record<string, unknown>>('profiles', 'joined_at.desc'),
        supabaseFetchTable<Record<string, unknown>>('subscribers', 'subscribed_at.desc'),
        supabaseFetchTable<Record<string, unknown>>('payments', 'created_at.desc'),
        supabaseFetchTable<Record<string, unknown>>('booked_ads', 'created_at.desc'),
        supabaseFetchTable<Record<string, unknown>>('audit_logs', 'created_at.desc'),
        supabaseFetchTable<Record<string, unknown>>('site_settings'),
        supabaseFetchTable<Record<string, unknown>>('submitted_tools', 'created_at.desc'),
      ]);

    if (Array.isArray(profilesRows) && profilesRows.length > 0) {
      const delUsers = (() => {
        try { return new Set<string>(JSON.parse(localStorage.getItem('pb_admin_deleted_user_ids') || '[]')); } catch { return new Set<string>(); }
      })();
      setRegisteredUsers(
        profilesRows
          .filter((r) => !delUsers.has(String(r.id || r.email)))
          .map((r) => ({
          id: String(r.id || r.email),
          name: String(r.name || 'Maker'),
          email: String(r.email || ''),
          role: (r.role as RegisteredUser['role']) || 'user',
          status: (r.status as RegisteredUser['status']) || 'active',
          joinedAt: String(r.joined_at || new Date().toISOString()),
          lastActiveAt: String(r.last_active_at || r.joined_at || new Date().toISOString()),
          launchesCount: Number(r.launches_count || 0),
          provider: 'supabase',
        }))
      );
    }

    if (Array.isArray(subRows) && subRows.length > 0) {
      const delSubs = (() => {
        try { return new Set<string>(JSON.parse(localStorage.getItem('pb_admin_deleted_sub_ids') || '[]')); } catch { return new Set<string>(); }
      })();
      setSubscribers(
        subRows
          .filter((r) => !delSubs.has(String(r.id)))
          .map((r) => ({
          id: String(r.id),
          email: String(r.email),
          source: String(r.source || 'Website'),
          status: (r.status as NewsletterSubscriber['status']) || 'active',
          subscribedAt: String(r.subscribed_at || new Date().toISOString()),
        }))
      );
    }

    if (Array.isArray(payRows) && payRows.length > 0) {
      setPayments(
        payRows.map((r) => ({
          id: String(r.id),
          orderNumber: String(r.order_number || r.id),
          userEmail: String(r.user_email || ''),
          plan: (r.plan as PaymentRecord['plan']) || 'boost',
          itemLabel: String(r.item_label || ''),
          amountUsd: Number(r.amount_usd || 0),
          status: (r.status as PaymentRecord['status']) || 'pending',
          gateway: (r.gateway as PaymentRecord['gateway']) || 'checkout_pending',
          createdAt: String(r.created_at || new Date().toISOString()),
        }))
      );
    }

    if (Array.isArray(adRows) && adRows.length > 0) {
      const delAds = (() => {
        try { return new Set<string>(JSON.parse(localStorage.getItem('pb_admin_deleted_ad_ids') || '[]')); } catch { return new Set<string>(); }
      })();
      setBookedAds(
        adRows
          .filter((r) => !delAds.has(String(r.id)))
          .map((r) => ({
          id: String(r.id),
          spot: (r.spot as BookedAd['spot']) || 'sidebar',
          brandName: String(r.brand_name || ''),
          headline: String(r.headline || ''),
          url: String(r.url || ''),
          ctaText: String(r.cta_text || 'Try now'),
          weekLabel: String(r.week_label || '7 Days'),
          startDate: r.start_date ? String(r.start_date) : undefined,
          durationDays: r.duration_days ? Number(r.duration_days) : undefined,
          bannerUrl: r.banner_url ? String(r.banner_url) : undefined,
          ownerEmail: r.owner_email ? String(r.owner_email) : undefined,
          status: (r.status as BookedAd['status']) || 'approved',
          rejectionReason: r.rejection_reason ? String(r.rejection_reason) : undefined,
          createdAt: r.created_at ? String(r.created_at) : undefined,
        }))
      );
    }

    if (Array.isArray(logRows) && logRows.length > 0) {
      setAuditLogs(
        logRows.map((r) => ({
          id: String(r.id),
          actorEmail: String(r.actor_email || ''),
          action: String(r.action || ''),
          target: String(r.target || ''),
          details: String(r.details || ''),
          createdAt: String(r.created_at || new Date().toISOString()),
        }))
      );
    }

    if (Array.isArray(settingsRows) && settingsRows[0]) {
      const s = settingsRows[0];
      const rawFeatured = Number(s.featured_ad_price_usd ?? 10);
      const rawSidebar = Number(s.sidebar_ad_price_usd ?? 5);
      // Migrate legacy initial defaults (29 / 9) cleanly to updated (10 / 5) rates
      const featuredPrice = rawFeatured === 29 && rawSidebar === 9 ? 10 : rawFeatured;
      const sidebarPrice = rawFeatured === 29 && rawSidebar === 9 ? 5 : rawSidebar;
      setSiteSettings((prev) => ({
        ...prev,
        boostPriceUsd: Number(s.boost_price_usd ?? 4.99),
        featuredAdPriceUsd: featuredPrice,
        sidebarAdPriceUsd: sidebarPrice,
        floatingAdPriceUsd: Number(s.floating_ad_price_usd ?? 10),
        subpageAdPriceUsd: Number(s.subpage_ad_price_usd ?? 5),
        dailyDropSize: Number(s.daily_drop_size ?? 30),
        autoApproveSubmissions: Boolean(s.auto_approve_submissions),
        maintenanceBanner: String(s.maintenance_banner || ''),
      }));
    }

    if (Array.isArray(toolRows) && toolRows.length > 0) {
      const cloudTools: LaunchProduct[] = toolRows.map((r) => ({
        id: String(r.id),
        slug: String(r.slug),
        name: String(r.name),
        tagline: String(r.tagline),
        description: String(r.description || r.tagline),
        category: String(r.category || 'AI'),
        domain: String(r.domain || ''),
        url: String(r.url || ''),
        pricing: (r.pricing as LaunchProduct['pricing']) || 'Freemium',
        visits: Number(r.visits || 0),
        votes: Number(r.votes || 0),
        makerName: String(r.maker_name || 'Maker'),
        makerInitial: String(r.name || 'A').charAt(0).toUpperCase(),
        makerColor: '#0367FC',
        boosted: Boolean(r.boosted),
        verified: Boolean(r.verified),
        week: 49,
        year: new Date().getUTCFullYear(),
        logoBg: '#0367FC',
        logoFg: '#FFFFFF',
        logoIcon: String(r.name || 'A').charAt(0).toUpperCase(),
        launchedAt: String(r.launched_at || getTodayDateIST()),
        moderationStatus: (r.moderation_status as LaunchProduct['moderationStatus']) || 'approved',
        submittedByEmail: r.submitted_by_email ? String(r.submitted_by_email) : undefined,
        rejectionReason: r.rejection_reason ? String(r.rejection_reason) : undefined,
      }));
      cloudToolsRef.current = cloudTools;
      syncProductsForDate(effectiveReleaseDateRef.current);
    }

    return true;
  }, [syncProductsForDate]);

  useEffect(() => {
    void syncFromCloud();
  }, [syncFromCloud]);

  const handleUserAuth = async (params: {
    mode: 'signup' | 'login';
    name: string;
    email: string;
    password: string;
  }): Promise<{ ok: boolean; message?: string }> => {
    const cleanEmail = params.email.trim().toLowerCase();
    const existing = registeredUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing?.status === 'banned') {
      return { ok: false, message: 'This account has been suspended by an administrator.' };
    }

    if (isSupabaseConfigured()) {
      const authRes =
        params.mode === 'signup'
          ? await supabaseSignUp(cleanEmail, params.password, params.name)
          : await supabaseSignIn(cleanEmail, params.password);
      if (!authRes.ok) {
        return { ok: false, message: authRes.error || 'Authentication failed.' };
      }
      setUserEmail(cleanEmail);
      localStorage.setItem('pb_user', cleanEmail);
      const nowIso = new Date().toISOString();
      const userObj: RegisteredUser = existing
        ? { ...existing, lastActiveAt: nowIso, name: params.name.trim() || existing.name, provider: 'supabase' }
        : {
            id: `usr-${Date.now()}`,
            name: params.name.trim() || cleanEmail.split('@')[0],
            email: cleanEmail,
            role: cleanEmail === 'deepkumarnandvana8134@gmail.com' ? 'admin' : 'user',
            status: 'active',
            joinedAt: nowIso,
            lastActiveAt: nowIso,
            launchesCount: 0,
            provider: 'supabase',
          };
      setRegisteredUsers((prev) => [userObj, ...prev.filter((u) => u.email.toLowerCase() !== cleanEmail)]);
      appendAuditLog(
        params.mode === 'signup' ? 'USER_SIGNUP' : 'USER_LOGIN',
        cleanEmail,
        'Authenticated via Supabase Auth',
        cleanEmail
      );
      return {
        ok: true,
        message:
          'needsEmailConfirm' in authRes && authRes.needsEmailConfirm
            ? 'Check your email to confirm your Supabase signup link.'
            : undefined,
      };
    }

    // Local Sandbox Account Creation / Login
    const nowIso = new Date().toISOString();
    const userObj: RegisteredUser = existing
      ? { ...existing, lastActiveAt: nowIso, name: params.name.trim() || existing.name }
      : {
          id: `usr-${Date.now()}`,
          name: params.name.trim() || cleanEmail.split('@')[0],
          email: cleanEmail,
          role: cleanEmail === 'deepkumarnandvana8134@gmail.com' ? 'admin' : 'user',
          status: 'active',
          joinedAt: nowIso,
          lastActiveAt: nowIso,
          launchesCount: 0,
          provider: 'local',
        };
    setRegisteredUsers((prev) => [userObj, ...prev.filter((u) => u.email.toLowerCase() !== cleanEmail)]);
    setUserEmail(cleanEmail);
    localStorage.setItem('pb_user', cleanEmail);
    appendAuditLog(
      params.mode === 'signup' ? 'USER_SIGNUP' : 'USER_LOGIN',
      cleanEmail,
      `${params.mode === 'signup' ? 'Registered' : 'Signed in'} (Local browser workspace)`,
      cleanEmail
    );
    return { ok: true };
  };

  const handleBookAd = (ad: BookedAd) => {
    const preparedAd: BookedAd = {
      ...ad,
      status: ad.status || 'pending',
      createdAt: ad.createdAt || new Date().toISOString(),
    };
    setBookedAds((prev) => [preparedAd, ...prev]);
    const priceBySpot: Record<BookedAd['spot'], number> = {
      featured: siteSettings.featuredAdPriceUsd,
      floating: siteSettings.floatingAdPriceUsd,
      sidebar: siteSettings.sidebarAdPriceUsd,
      subpage: siteSettings.subpageAdPriceUsd,
    };
    const planBySpot: Record<BookedAd['spot'], PaymentRecord['plan']> = {
      featured: 'featured_ad',
      floating: 'floating_ad',
      sidebar: 'sidebar_ad',
      subpage: 'subpage_ad',
    };
    const amount = priceBySpot[ad.spot];
    const pay: PaymentRecord = {
      id: `pay-${Date.now()}`,
      orderNumber: `AB-${Date.now().toString().slice(-6)}`,
      userEmail: ad.ownerEmail || userEmail || 'sponsor@unknown.com',
      plan: planBySpot[ad.spot],
      itemLabel: `${ad.brandName} (${ad.weekLabel})`,
      amountUsd: amount,
      status: 'pending',
      gateway: 'checkout_pending',
      createdAt: new Date().toISOString(),
    };
    setPayments((prev) => [pay, ...prev]);
    appendAuditLog(
      'AD_BOOKED',
      ad.brandName,
      `${ad.spot} slot (${ad.weekLabel}) — $${amount} [${preparedAd.status}]`,
      pay.userEmail
    );
    void supabaseUpsertRow('booked_ads', {
      id: preparedAd.id,
      spot: preparedAd.spot,
      brand_name: preparedAd.brandName,
      headline: preparedAd.headline,
      url: preparedAd.url,
      cta_text: preparedAd.ctaText,
      week_label: preparedAd.weekLabel,
      start_date: preparedAd.startDate || getTodayDateIST(),
      duration_days: preparedAd.durationDays || (preparedAd.spot === 'floating' ? 30 : 7),
      banner_url: preparedAd.bannerUrl || null,
      owner_email: pay.userEmail,
      status: preparedAd.status,
    });
    void supabaseUpsertRow('payments', {
      id: pay.id,
      order_number: pay.orderNumber,
      user_email: pay.userEmail,
      plan: pay.plan,
      item_label: pay.itemLabel,
      amount_usd: pay.amountUsd,
      status: pay.status,
      gateway: pay.gateway,
    });
  };

  const handleSubscribeNewsletter = (
    email: string,
    source = 'Right Sidebar'
  ): { ok: boolean; duplicate?: boolean } => {
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) return { ok: false };
    const already = subscribers.some((s) => s.email.toLowerCase() === clean);
    if (already) return { ok: true, duplicate: true };
    const sub: NewsletterSubscriber = {
      id: `sub-${Date.now()}`,
      email: clean,
      source,
      status: 'active',
      subscribedAt: new Date().toISOString(),
    };
    setSubscribers((prev) => [sub, ...prev]);
    appendAuditLog('NEWSLETTER_SIGNUP', clean, `Subscribed via ${source}`, clean);
    void supabaseUpsertRow('subscribers', {
      id: sub.id,
      email: sub.email,
      source: sub.source,
      status: sub.status,
      subscribed_at: sub.subscribedAt,
    });
    fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: clean, source }),
    }).catch(() => {});
    return { ok: true };
  };

  const handleRecordSearch = (query: string) => {
    const clean = query.trim().toLowerCase();
    if (clean.length < 2) return;
    setSearchLogs((prev) => {
      const idx = prev.findIndex((item) => item.query === clean);
      const now = new Date().toISOString();
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], count: next[idx].count + 1, lastSearchedAt: now };
        return next;
      }
      return [{ query: clean, count: 1, lastSearchedAt: now }, ...prev].slice(0, 100);
    });
  };

  const handleAddLaunch = (newProduct: LaunchProduct) => {
    const approvedNow = siteSettings.autoApproveSubmissions;
    const prepared: LaunchProduct = {
      ...newProduct,
      moderationStatus: approvedNow ? 'approved' : 'pending',
      submittedByEmail: newProduct.submittedByEmail || userEmail || undefined,
      launchedAt: newProduct.launchedAt || todayDateKey,
    };

    setProducts((prev) => {
      const next = [prepared, ...prev];
      try {
        const custom = next.filter((p) => p.id.startsWith('custom-') || p.id.startsWith('admin-'));
        localStorage.setItem('pb_custom_launches', JSON.stringify(custom));
      } catch {
        // ignore storage failure
      }
      return next;
    });

    if (prepared.submittedByEmail) {
      setRegisteredUsers((prev) =>
        prev.map((u) =>
          u.email.toLowerCase() === prepared.submittedByEmail?.toLowerCase()
            ? { ...u, launchesCount: u.launchesCount + 1, role: u.role === 'user' ? 'maker' : u.role }
            : u
        )
      );
    }

    if (prepared.boosted) {
      const pay: PaymentRecord = {
        id: `pay-${Date.now()}`,
        orderNumber: `BST-${Date.now().toString().slice(-6)}`,
        userEmail: prepared.submittedByEmail || 'maker@unknown.com',
        plan: 'boost',
        itemLabel: `Launch Boost: ${prepared.name}`,
        amountUsd: siteSettings.boostPriceUsd,
        status: 'pending',
        gateway: 'checkout_pending',
        createdAt: new Date().toISOString(),
      };
      setPayments((prev) => [pay, ...prev]);
      void supabaseUpsertRow('payments', {
        id: pay.id,
        order_number: pay.orderNumber,
        user_email: pay.userEmail,
        plan: pay.plan,
        item_label: pay.itemLabel,
        amount_usd: pay.amountUsd,
        status: pay.status,
        gateway: pay.gateway,
      });
    }

    appendAuditLog(
      'TOOL_SUBMITTED',
      prepared.name,
      `${approvedNow ? 'Auto-approved' : 'Queued for admin review'} (${prepared.category})`,
      prepared.submittedByEmail || 'anonymous'
    );

    void supabaseUpsertRow('submitted_tools', {
      id: prepared.id,
      slug: prepared.slug,
      name: prepared.name,
      tagline: prepared.tagline,
      description: prepared.description,
      category: prepared.category,
      domain: prepared.domain,
      url: prepared.url,
      pricing: prepared.pricing || 'Freemium',
      visits: prepared.visits,
      votes: prepared.votes,
      maker_name: prepared.makerName,
      submitted_by_email: prepared.submittedByEmail || null,
      boosted: Boolean(prepared.boosted),
      verified: Boolean(prepared.verified),
      moderation_status: prepared.moderationStatus || 'pending',
      launched_at: prepared.launchedAt,
    });

    setFeedMode('all');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleAddReview = (review: ToolReview) => {
    setReviews((prev) => [review, ...prev]);
    appendAuditLog(
      'TOOL_REVIEW',
      review.productId,
      `${review.rating}★ by ${review.authorName}`,
      review.authorEmail || review.authorName
    );
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const activePublicAds = useMemo(
    () => bookedAds.filter((a) => a.status !== 'pending' && a.status !== 'rejected'),
    [bookedAds]
  );

  const publicProducts = useMemo(
    () =>
      products.filter(
        (p) => p.moderationStatus !== 'pending' && p.moderationStatus !== 'rejected'
      ),
    [products]
  );

  const liveCategoryCount = useMemo(
    () => new Set(publicProducts.map((p) => p.category)).size,
    [publicProducts]
  );

  const activeWeekInfo = WEEKS_DATA[8];

  const latestLaunchDate = useMemo(() => {
    const dated = publicProducts
      .map((p) => p.launchedAt)
      .filter((d): d is string => Boolean(d))
      .sort()
      .reverse();
    return dated[0] || '2026-12-05';
  }, [publicProducts]);

  const todayCount = useMemo(
    () => publicProducts.filter((p) => p.launchedAt === latestLaunchDate).length || 30,
    [publicProducts, latestLaunchDate]
  );

  const feedProducts = useMemo(() => {
    let base = publicProducts;
    if (feedMode === 'today') {
      const todayMatches = publicProducts.filter((p) => p.launchedAt === latestLaunchDate);
      base = todayMatches.length > 0 ? todayMatches : publicProducts.slice(0, 30);
    } else if (feedMode === 'freemium') {
      base = publicProducts.filter((p) =>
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
      const dateCmp = (b.launchedAt || '').localeCompare(a.launchedAt || '');
      if (dateCmp !== 0) return dateCmp;
      return 0;
    });
  }, [publicProducts, feedMode, latestLaunchDate]);

  const totalVotes = useMemo(
    () => publicProducts.reduce((sum, p) => sum + p.votes, 0),
    [publicProducts]
  );

  const totalVisits = useMemo(
    () => publicProducts.reduce((sum, p) => sum + p.visits, 0),
    [publicProducts]
  );

  const detailSlug = route.startsWith('/p/') ? route.slice(3) : null;
  const detailProduct = detailSlug
    ? publicProducts.find((p) => p.slug === detailSlug) || null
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
          allProducts={publicProducts}
          votedIds={votedIds}
          savedIds={savedIds}
          compareIds={compareIds}
          reviews={reviews}
          userEmail={userEmail}
          hasVoted={votedIds.includes(detailProduct.id)}
          isSaved={savedIds.includes(detailProduct.id)}
          onToggleVote={handleToggleVote}
          onToggleSave={handleToggleSave}
          onToggleCompare={handleToggleCompare}
          onAddReview={handleAddReview}
          onDeleteReview={handleDeleteReview}
          onTrackVisit={handleTrackVisit}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/alternatives' || route.startsWith('/alternatives/')) {
      return <AlternativesPage currentRoute={route} onNavigate={navigate} />;
    }

    switch (route) {
      case '/skills':
        return <ClaudeSkillsPage />;
      case '/leaderboard':
        return (
          <LeaderboardPage
            products={publicProducts}
            votedIds={votedIds}
            savedIds={savedIds}
            compareIds={compareIds}
            onToggleVote={handleToggleVote}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onTrackVisit={handleTrackVisit}
            onNavigate={navigate}
          />
        );
      case '/stacks':
        return (
          <AiStacksPage
            products={publicProducts}
            savedIds={savedIds}
            compareIds={compareIds}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onSetCompareIds={setCompareIds}
            onTrackVisit={handleTrackVisit}
            onNavigate={navigate}
          />
        );
      case '/compare':
        return (
          <ToolComparePage
            products={publicProducts}
            compareIds={compareIds}
            votedIds={votedIds}
            savedIds={savedIds}
            reviews={reviews}
            onToggleCompare={handleToggleCompare}
            onSetCompareIds={setCompareIds}
            onToggleVote={handleToggleVote}
            onToggleSave={handleToggleSave}
            onTrackVisit={handleTrackVisit}
            onNavigate={navigate}
          />
        );
      case '/categories':
      case '/search':
        return <SearchPage products={publicProducts} onNavigate={navigate} />;
      case '/pricing':
        return (
          <PricingPage
            onNavigate={navigate}
            featuredPriceUsd={siteSettings.featuredAdPriceUsd}
            sidebarPriceUsd={siteSettings.sidebarAdPriceUsd}
            floatingPriceUsd={siteSettings.floatingAdPriceUsd}
            subpagePriceUsd={siteSettings.subpageAdPriceUsd}
          />
        );
      case '/sponsor':
        return (
          <SponsorPage
            openSidebarSlots={Math.max(
              0,
              4 - activePublicAds.filter((a) => a.spot === 'sidebar').length
            )}
            onNavigate={navigate}
            onBookAd={handleBookAd}
            userEmail={userEmail}
            featuredPriceUsd={siteSettings.featuredAdPriceUsd}
            sidebarPriceUsd={siteSettings.sidebarAdPriceUsd}
            floatingPriceUsd={siteSettings.floatingAdPriceUsd}
            subpagePriceUsd={siteSettings.subpageAdPriceUsd}
          />
        );
      case '/submit':
        return (
          <SubmitPage
            onNavigate={navigate}
            userEmail={userEmail}
            onAddLaunch={handleAddLaunch}
            initialUrl={prefillSubmitUrl}
            autoApprove={siteSettings.autoApproveSubmissions}
            boostPriceUsd={siteSettings.boostPriceUsd}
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
      case '/login':
        return (
          <LoginPage
            userEmail={userEmail}
            onAuthSubmit={handleUserAuth}
            onSignOut={() => {
              setUserEmail(null);
              localStorage.removeItem('pb_user');
              clearStoredAuthToken();
            }}
            onNavigate={navigate}
          />
        );
      case '/about':
        return (
          <AboutPage
            totalProducts={Math.max(publicProducts.length, TOTAL_ALTERN_COUNT)}
            totalCategories={Math.max(liveCategoryCount, PRODUCT_CATEGORIES.length - 1)}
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
              totalCount={Math.max(publicProducts.length, TOTAL_ALTERN_COUNT)}
              todayCount={todayCount}
              latestDate={latestLaunchDate}
            />

            <div className="px-3 sm:px-5 pt-4 pb-10 space-y-5">
              {/* Launch Hero Card */}
              <LaunchHeroCard
                totalProducts={Math.max(publicProducts.length, TOTAL_ALTERN_COUNT)}
                totalCategories={Math.max(liveCategoryCount, PRODUCT_CATEGORIES.length - 1)}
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
                  totalProducts={Math.max(publicProducts.length, TOTAL_ALTERN_COUNT)}
                  totalVisits={totalVisits}
                  totalCategories={Math.max(liveCategoryCount, PRODUCT_CATEGORIES.length - 1)}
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
                  onBlur={() => {
                    if (boardQuery.trim().length >= 2) {
                      handleRecordSearch(boardQuery);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && boardQuery.trim().length >= 2) {
                      handleRecordSearch(boardQuery);
                    }
                  }}
                  placeholder={`Search ${Math.max(publicProducts.length, TOTAL_ALTERN_COUNT).toLocaleString()} AI tools, categories, or domains…`}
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

              {/* Curated AI Stacks Quick Access Strip */}
              <div className="rounded-xl border border-line bg-surface p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#D2F801] px-2 py-1 text-[10px] font-bold text-[#161616]">
                    <Layers className="w-3 h-3" />
                    AI STACKS
                  </span>
                  {[
                    'Free Student',
                    'Creators & Video',
                    'Founder Coding',
                    'Automation',
                  ].map((pack) => (
                    <button
                      key={pack}
                      type="button"
                      onClick={() => navigate('/stacks')}
                      className="rounded-lg border border-line bg-sunk/60 hover:border-[#0367FC] px-2.5 py-1 text-[11px] font-medium text-ink whitespace-nowrap transition-colors"
                    >
                      {pack}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/compare')}
                  className="rounded-lg bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] hover:bg-[#0367FC]/20 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                >
                  <GitCompare className="w-3 h-3" />
                  <span>Compare tools</span>
                </button>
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
                      {showFeedAd && (
                        <CommunityAdBanner
                          variant="compact"
                          badge="FEATURED COMMUNITY"
                          activeAd={activePublicAds.find((a) => a.spot === 'subpage') ?? null}
                        />
                      )}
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
                                isCompared={compareIds.includes(product.id)}
                                onToggleVote={handleToggleVote}
                                onToggleSave={handleToggleSave}
                                onToggleCompare={handleToggleCompare}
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
                                  activeAd={activePublicAds.find((a) => a.spot === 'featured')}
                                />
                              )}
                            </React.Fragment>
                          );
                        })}
                        {showFeedAd && pagedList.length < 3 && (
                          <FeaturedSpotAd
                            onNavigate={navigate}
                            activeAd={activePublicAds.find((a) => a.spot === 'featured')}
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
                sidebarAds={activePublicAds.filter((a) => a.spot === 'sidebar')}
                onSubscribeNewsletter={handleSubscribeNewsletter}
              />
            </div>
          </>
        );
    }
  };

  if (route === '/admin') {
    return (
      <AdminPage
        products={products}
        queuedDrops={queuedDrops}
        bookedAds={bookedAds}
        registeredUsers={registeredUsers}
        payments={payments}
        subscribers={subscribers}
        auditLogs={auditLogs}
        searchLogs={searchLogs}
        siteSettings={siteSettings}
        categories={PRODUCT_CATEGORIES}
        releasedUntil={effectiveReleaseDate}
        theme={theme}
        onChangeTheme={setTheme}
        onAddTool={(newTool) => {
          const readyTool: LaunchProduct = {
            ...newTool,
            moderationStatus: 'approved',
          };
          setProducts((prev) => {
            const next = [readyTool, ...prev];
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
          appendAuditLog('ADMIN_ADD_TOOL', readyTool.name, `Added to ${readyTool.category}`);
          void supabaseUpsertRow('submitted_tools', {
            id: readyTool.id,
            slug: readyTool.slug,
            name: readyTool.name,
            tagline: readyTool.tagline,
            description: readyTool.description,
            category: readyTool.category,
            domain: readyTool.domain,
            url: readyTool.url,
            pricing: readyTool.pricing || 'Freemium',
            visits: readyTool.visits,
            votes: readyTool.votes,
            maker_name: readyTool.makerName,
            boosted: Boolean(readyTool.boosted),
            verified: Boolean(readyTool.verified),
            moderation_status: 'approved',
            launched_at: readyTool.launchedAt,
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
          setProducts((prev) => {
            const next = prev.map((p) => {
              if (p.id !== id) return p;
              const updated = { ...p, ...patch };
              if (patch.votes !== undefined || patch.visits !== undefined) {
                saveToolStat(id, updated.votes, updated.visits);
              }
              return updated;
            });
            try {
              const custom = next.filter(
                (p) => p.id.startsWith('custom-') || p.id.startsWith('admin-')
              );
              localStorage.setItem('pb_custom_launches', JSON.stringify(custom));
            } catch {
              // ignore
            }
            return next;
          });
          appendAuditLog(
            'ADMIN_UPDATE_TOOL',
            id,
            Object.keys(patch).join(', ') || 'Updated fields'
          );
          if (id.startsWith('custom-') || id.startsWith('admin-')) {
            const dbPatch: Record<string, unknown> = {};
            if (patch.name !== undefined) dbPatch.name = patch.name;
            if (patch.tagline !== undefined) dbPatch.tagline = patch.tagline;
            if (patch.category !== undefined) dbPatch.category = patch.category;
            if (patch.pricing !== undefined) dbPatch.pricing = patch.pricing;
            if (patch.url !== undefined) dbPatch.url = patch.url;
            if (patch.votes !== undefined) dbPatch.votes = patch.votes;
            if (patch.visits !== undefined) dbPatch.visits = patch.visits;
            if (patch.boosted !== undefined) dbPatch.boosted = patch.boosted;
            if (patch.verified !== undefined) dbPatch.verified = patch.verified;
            if (patch.moderationStatus !== undefined) {
              dbPatch.moderation_status = patch.moderationStatus;
            }
            if (patch.rejectionReason !== undefined) {
              dbPatch.rejection_reason = patch.rejectionReason;
            }
            void supabaseUpdateRow('submitted_tools', 'id', id, dbPatch);
          }
        }}
        onDeleteTool={(id) => {
          try {
            const raw = localStorage.getItem('pb_admin_deleted_ids');
            const del: string[] = raw ? JSON.parse(raw) : [];
            if (!del.includes(id)) {
              del.push(id);
              localStorage.setItem('pb_admin_deleted_ids', JSON.stringify(del));
            }
            const rawCustom = localStorage.getItem('pb_custom_launches');
            if (rawCustom) {
              const parsed = JSON.parse(rawCustom) as LaunchProduct[];
              localStorage.setItem(
                'pb_custom_launches',
                JSON.stringify(parsed.filter((p) => p.id !== id))
              );
            }
          } catch {
            // ignore
          }
          setProducts((prev) => prev.filter((p) => p.id !== id));
          appendAuditLog('ADMIN_DELETE_TOOL', id, 'Removed from catalog');
          void supabaseDeleteRow('submitted_tools', 'id', id);
        }}
        onBulkUpdateTools={(ids, patch) => {
          try {
            const raw = localStorage.getItem('pb_admin_overrides');
            const ov = raw ? JSON.parse(raw) : {};
            ids.forEach((id) => {
              ov[id] = { ...(ov[id] || {}), ...patch };
            });
            localStorage.setItem('pb_admin_overrides', JSON.stringify(ov));
          } catch {
            // ignore
          }
          const idSet = new Set(ids);
          setProducts((prev) =>
            prev.map((p) => (idSet.has(p.id) ? { ...p, ...patch } : p))
          );
          appendAuditLog(
            'ADMIN_BULK_UPDATE',
            `${ids.length} tools`,
            `Applied ${Object.keys(patch).join(', ')}`
          );
        }}
        onBulkDeleteTools={(ids) => {
          const idSet = new Set(ids);
          try {
            const raw = localStorage.getItem('pb_admin_deleted_ids');
            const del: string[] = raw ? JSON.parse(raw) : [];
            ids.forEach((id) => {
              if (!del.includes(id)) del.push(id);
            });
            localStorage.setItem('pb_admin_deleted_ids', JSON.stringify(del));
            const rawCustom = localStorage.getItem('pb_custom_launches');
            if (rawCustom) {
              const parsed = JSON.parse(rawCustom) as LaunchProduct[];
              localStorage.setItem(
                'pb_custom_launches',
                JSON.stringify(parsed.filter((p) => !idSet.has(p.id)))
              );
            }
          } catch {
            // ignore
          }
          setProducts((prev) => prev.filter((p) => !idSet.has(p.id)));
          appendAuditLog('ADMIN_BULK_DELETE', `${ids.length} tools`, 'Bulk deleted from catalog');
          ids.forEach((id) => {
            void supabaseDeleteRow('submitted_tools', 'id', id);
          });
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
          appendAuditLog('ADMIN_RELEASE_BATCH', nextDate, `Released +${count} daily tools`);
          return { date: nextDate, count };
        }}
        onAddAd={(ad) => {
          const readyAd: BookedAd = { ...ad, status: ad.status || 'approved' };
          setBookedAds((prev) => [readyAd, ...prev]);
          appendAuditLog('ADMIN_ADD_AD', readyAd.brandName, `${readyAd.spot} spot added`);
          void supabaseUpsertRow('booked_ads', {
            id: readyAd.id,
            spot: readyAd.spot,
            brand_name: readyAd.brandName,
            headline: readyAd.headline,
            url: readyAd.url,
            cta_text: readyAd.ctaText,
            week_label: readyAd.weekLabel,
            start_date: readyAd.startDate || getTodayDateIST(),
            duration_days: readyAd.durationDays || (readyAd.spot === 'floating' ? 30 : 7),
            owner_email: readyAd.ownerEmail || 'deepkumarnandvana8134@gmail.com',
            status: readyAd.status,
          });
        }}
        onUpdateAd={(id, patch) => {
          setBookedAds((prev) =>
            prev.map((ad) => (ad.id === id ? { ...ad, ...patch } : ad))
          );
          appendAuditLog('ADMIN_UPDATE_AD', id, JSON.stringify(patch));
          const dbPatch: Record<string, unknown> = {};
          if (patch.status !== undefined) dbPatch.status = patch.status;
          if (patch.startDate !== undefined) dbPatch.start_date = patch.startDate;
          if (patch.rejectionReason !== undefined) dbPatch.rejection_reason = patch.rejectionReason;
          void supabaseUpdateRow('booked_ads', 'id', id, dbPatch);
        }}
        onLoadDemoAds={() => {
          try {
            localStorage.removeItem('pb_admin_deleted_ad_ids');
          } catch {
            // ignore
          }
          setBookedAds(DEMO_SAMPLE_ADS);
          appendAuditLog('ADMIN_LOAD_DEMO_ADS', 'all_spots', 'Loaded all default ads');
        }}
        onRemoveAd={(id) => {
          try {
            const raw = localStorage.getItem('pb_admin_deleted_ad_ids');
            const del: string[] = raw ? JSON.parse(raw) : [];
            if (!del.includes(id)) {
              del.push(id);
              localStorage.setItem('pb_admin_deleted_ad_ids', JSON.stringify(del));
            }
          } catch {
            // ignore
          }
          setBookedAds((prev) => prev.filter((ad) => ad.id !== id));
          appendAuditLog('ADMIN_REMOVE_AD', id, 'Removed sponsor slot');
          void supabaseDeleteRow('booked_ads', 'id', id);
        }}
        onUpdateUser={(id, patch) => {
          setRegisteredUsers((prev) =>
            prev.map((u) => {
              if (u.id !== id) return u;
              const next = { ...u, ...patch };
              void supabaseUpdateRow('profiles', 'email', u.email, {
                role: next.role,
                status: next.status,
              });
              appendAuditLog('ADMIN_UPDATE_USER', u.email, JSON.stringify(patch));
              return next;
            })
          );
        }}
        onDeleteUser={(id) => {
          try {
            const raw = localStorage.getItem('pb_admin_deleted_user_ids');
            const del: string[] = raw ? JSON.parse(raw) : [];
            if (!del.includes(id)) {
              del.push(id);
              localStorage.setItem('pb_admin_deleted_user_ids', JSON.stringify(del));
            }
          } catch {
            // ignore
          }
          setRegisteredUsers((prev) => {
            const target = prev.find((u) => u.id === id);
            if (target) appendAuditLog('ADMIN_DELETE_USER', target.email, 'Removed user record');
            return prev.filter((u) => u.id !== id);
          });
          void supabaseDeleteRow('profiles', 'id', id);
        }}
        onAddPayment={(payment) => {
          setPayments((prev) => [payment, ...prev]);
          appendAuditLog('ADMIN_ADD_PAYMENT', payment.orderNumber, `$${payment.amountUsd} (${payment.status})`);
          void supabaseUpsertRow('payments', {
            id: payment.id,
            order_number: payment.orderNumber,
            user_email: payment.userEmail,
            plan: payment.plan,
            item_label: payment.itemLabel,
            amount_usd: payment.amountUsd,
            status: payment.status,
            gateway: payment.gateway,
          });
        }}
        onUpdatePaymentStatus={(id, status) => {
          setPayments((prev) =>
            prev.map((p) => {
              if (p.id !== id) return p;
              appendAuditLog('ADMIN_PAYMENT_STATUS', p.orderNumber, `Marked ${status}`);
              void supabaseUpdateRow('payments', 'id', id, { status });
              return { ...p, status };
            })
          );
        }}
        onDeletePayment={(id) => {
          setPayments((prev) => prev.filter((p) => p.id !== id));
          appendAuditLog('ADMIN_DELETE_PAYMENT', id, 'Deleted payment record');
          void supabaseDeleteRow('payments', 'id', id);
        }}
        onSeedAllVotes={() => {
          let count = 0;
          const stats: Record<string, { votes: number; visits: number }> = {};
          setProducts((prev) =>
            prev.map((p, idx) => {
              let h = 0x811c9dc5;
              const key = `${p.id}:${idx}`;
              for (let i = 0; i < key.length; i++) {
                h ^= key.charCodeAt(i);
                h = Math.imul(h, 0x01000193) >>> 0;
              }
              const isPopular = Boolean(p.boosted) || Boolean(p.verified) || idx < 12;
              const seededVotes = p.boosted
                ? 14 + (h % 12)
                : isPopular
                  ? h % 26
                  : h % 20;
              const seededVisits = p.boosted ? 6 + (h % 5) : seededVotes === 0 ? h % 3 : 2 + (h % 6);
              count++;
              stats[p.id] = { votes: seededVotes, visits: seededVisits };
              return { ...p, votes: seededVotes, visits: seededVisits };
            })
          );
          try {
            localStorage.setItem('pb_tool_stats', JSON.stringify(stats));
          } catch {
            // ignore
          }
          appendAuditLog('ADMIN_SEED_VOTES', 'all_tools', `Set varied 0-19 / 0-25 votes across ${count} tools`);
          return count;
        }}
        onAddSubscriber={(sub) => {
          setSubscribers((prev) => [sub, ...prev.filter((s) => s.email !== sub.email)]);
          appendAuditLog('ADMIN_ADD_SUBSCRIBER', sub.email, `Source: ${sub.source}`);
          void supabaseUpsertRow('subscribers', {
            id: sub.id,
            email: sub.email,
            source: sub.source,
            status: sub.status,
            subscribed_at: sub.subscribedAt,
          });
        }}
        onRemoveSubscriber={(id) => {
          try {
            const raw = localStorage.getItem('pb_admin_deleted_sub_ids');
            const del: string[] = raw ? JSON.parse(raw) : [];
            if (!del.includes(id)) {
              del.push(id);
              localStorage.setItem('pb_admin_deleted_sub_ids', JSON.stringify(del));
            }
          } catch {
            // ignore
          }
          setSubscribers((prev) => {
            const target = prev.find((s) => s.id === id);
            if (target) appendAuditLog('ADMIN_REMOVE_SUBSCRIBER', target.email, 'Unsubscribed / removed');
            return prev.filter((s) => s.id !== id);
          });
          void supabaseDeleteRow('subscribers', 'id', id);
        }}
        onUpdateSiteSettings={(patch) => {
          setSiteSettings((prev) => {
            const next = { ...prev, ...patch };
            appendAuditLog('ADMIN_UPDATE_SETTINGS', 'site_settings', Object.keys(patch).join(', '));
            void supabaseUpsertRow('site_settings', {
              id: 1,
              boost_price_usd: next.boostPriceUsd,
              featured_ad_price_usd: next.featuredAdPriceUsd,
              sidebar_ad_price_usd: next.sidebarAdPriceUsd,
              daily_drop_size: next.dailyDropSize,
              auto_approve_submissions: next.autoApproveSubmissions,
              maintenance_banner: next.maintenanceBanner,
            });
            return next;
          });
        }}
        onSyncCloud={syncFromCloud}
        onResetAdmin={() => {
          try {
            localStorage.removeItem('pb_admin_overrides');
            localStorage.removeItem('pb_admin_deleted_ids');
            localStorage.removeItem('pb_admin_deleted_ad_ids');
            localStorage.removeItem('pb_admin_deleted_sub_ids');
            localStorage.removeItem('pb_admin_deleted_user_ids');
            localStorage.removeItem('pb_admin_released_until');
          } catch {
            // ignore
          }
          setReleasedUntilOverride(null);
          syncProductsForDate(getTodayDateIST());
          appendAuditLog('ADMIN_RESET', 'local_overrides', 'Reset local overrides and release date');
        }}
        onNavigate={navigate}
      />
    );
  }

  return (
    <div className="app-bg min-h-dvh pb-44 lg:pb-0 overflow-x-clip">
      {siteSettings.maintenanceBanner.trim() && (
        <div className="bg-[#0367FC] text-white text-center text-[12px] font-medium px-4 py-2">
          {siteSettings.maintenanceBanner}
        </div>
      )}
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
              clearStoredAuthToken();
            }}
          />
          <div className="flex-1">{renderCenterContent()}</div>
        </main>

        {/* Column 3: Right Sidebar */}
        <RightSidebar
          onNavigate={navigate}
          sidebarAds={activePublicAds.filter((a) => a.spot === 'sidebar')}
          onSubscribeNewsletter={handleSubscribeNewsletter}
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
      />

      {/* Sticky Floating Compare Tray */}
      {compareIds.length > 0 && route !== '/compare' && (
        <div className="fixed bottom-[82px] lg:bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-xl rounded-2xl border border-[#0367FC]/40 bg-[#161616] text-white px-4 py-2.5 shadow-2xl flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0 flex-1 flex-wrap">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616] shrink-0">
              <GitCompare className="w-3 h-3" />
              {compareIds.length}/3
            </span>
            {compareIds.map((cid) => {
              const found = publicProducts.find((p) => p.id === cid);
              if (!found) return null;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => handleToggleCompare(cid)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2 py-1 text-[11.5px] font-medium text-white truncate max-w-[140px]"
                >
                  <span className="truncate">{found.name}</span>
                  <X className="w-3 h-3 shrink-0 opacity-70" />
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-[11.5px] text-white/65 hover:text-white px-2 py-1"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => navigate('/compare')}
              className="h-8 px-3.5 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12px] font-semibold transition-colors"
            >
              Compare now →
            </button>
          </div>
        </div>
      )}

      {/* Quick Search Modal (Ctrl K) */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={publicProducts}
        onNavigate={navigate}
        onRecordSearch={handleRecordSearch}
      />

      {/* OpenAlternative-Style Floating Bottom-Right Sponsor Ad (15s Rotation) */}
      <FloatingSponsorAd
        ads={activePublicAds}
        products={publicProducts}
        currentRoute={route}
        onNavigate={navigate}
        hideOnMobileOverlay={compareIds.length > 0 && route !== '/compare'}
      />
    </div>
  );
}
