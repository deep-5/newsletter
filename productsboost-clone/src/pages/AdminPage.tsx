import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Ban,
  BarChart3,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCopy,
  CreditCard,
  Database,
  Download,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Menu,
  Moon,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  AdSpotType,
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
} from '../types';
import { AiraBoostLogo, ProductLogoTile, VerifiedBadge } from '../components/Icons';
import { getAdDayProgress, getTodayDateIST } from '../utils/adSchedule';
import {
  getSupabaseConfig,
  saveSupabaseConfig,
  testSupabaseConnection,
} from '../lib/supabase';

type AdminTab =
  | 'overview'
  | 'tools'
  | 'submissions'
  | 'queue'
  | 'users'
  | 'payments'
  | 'ads'
  | 'subscribers'
  | 'analytics'
  | 'settings';

const OWNER_ADMIN_EMAIL = 'deepkumarnandvana8134@gmail.com';
const ADMIN_HASH_KEY = 'pb_admin_pass_hash_v1';
const ADMIN_SESSION_KEY = 'pb_admin_unlocked_v1';

const SCHEMA_SQL_SNIPPET = `-- Paste into Supabase Dashboard -> SQL Editor -> Run
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL DEFAULT 'Maker',
  role TEXT NOT NULL DEFAULT 'user',
  status TEXT NOT NULL DEFAULT 'active',
  provider TEXT NOT NULL DEFAULT 'supabase',
  launches_count INTEGER NOT NULL DEFAULT 0,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.submitted_tools (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  domain TEXT NOT NULL,
  url TEXT NOT NULL,
  pricing TEXT DEFAULT 'Freemium',
  visits INTEGER NOT NULL DEFAULT 0,
  votes INTEGER NOT NULL DEFAULT 0,
  maker_name TEXT NOT NULL DEFAULT 'Maker',
  submitted_by_email TEXT,
  boosted BOOLEAN NOT NULL DEFAULT false,
  verified BOOLEAN NOT NULL DEFAULT false,
  moderation_status TEXT NOT NULL DEFAULT 'pending',
  rejection_reason TEXT,
  launched_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.booked_ads (
  id TEXT PRIMARY KEY,
  spot TEXT NOT NULL CHECK (spot IN ('featured', 'sidebar', 'floating', 'subpage')),
  brand_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  url TEXT NOT NULL,
  cta_text TEXT NOT NULL DEFAULT 'Try now',
  week_label TEXT NOT NULL DEFAULT '7 Days',
  start_date TEXT,
  duration_days INTEGER NOT NULL DEFAULT 7,
  banner_url TEXT,
  owner_email TEXT,
  status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.payments (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  user_email TEXT NOT NULL,
  plan TEXT NOT NULL CHECK (plan IN ('boost', 'featured_ad', 'sidebar_ad', 'floating_ad', 'subpage_ad')),
  item_label TEXT NOT NULL,
  amount_usd NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  gateway TEXT NOT NULL DEFAULT 'checkout_pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.subscribers (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL DEFAULT 'Website',
  status TEXT NOT NULL DEFAULT 'active',
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  boost_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 4.99,
  featured_ad_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 10.00,
  sidebar_ad_price_usd NUMERIC(10, 2) NOT NULL DEFAULT 5.00,
  daily_drop_size INTEGER NOT NULL DEFAULT 30,
  auto_approve_submissions BOOLEAN NOT NULL DEFAULT false,
  maintenance_banner TEXT NOT NULL DEFAULT ''
);
INSERT INTO public.site_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;`;

async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(input)
    );
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return input;
}

interface AdminPageProps {
  products: LaunchProduct[];
  queuedDrops: LaunchProduct[];
  bookedAds: BookedAd[];
  registeredUsers: RegisteredUser[];
  payments: PaymentRecord[];
  subscribers: NewsletterSubscriber[];
  auditLogs: AuditLogEntry[];
  searchLogs: SearchLogEntry[];
  siteSettings: SiteSettings;
  categories: string[];
  releasedUntil: string;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  onAddTool: (tool: LaunchProduct) => void;
  onUpdateTool: (id: string, patch: Partial<LaunchProduct>) => void;
  onDeleteTool: (id: string) => void;
  onBulkUpdateTools: (ids: string[], patch: Partial<LaunchProduct>) => void;
  onBulkDeleteTools: (ids: string[]) => void;
  onReleaseNextBatch: () => { date: string; count: number } | null;
  onAddAd: (ad: BookedAd) => void;
  onUpdateAd?: (id: string, patch: Partial<BookedAd>) => void;
  onLoadDemoAds?: () => void;
  onRemoveAd: (id: string) => void;
  onUpdateUser: (id: string, patch: Partial<RegisteredUser>) => void;
  onDeleteUser: (id: string) => void;
  onAddPayment: (payment: PaymentRecord) => void;
  onUpdatePaymentStatus: (id: string, status: PaymentRecord['status']) => void;
  onDeletePayment?: (id: string) => void;
  onSeedAllVotes?: () => number;
  onAddSubscriber: (sub: NewsletterSubscriber) => void;
  onRemoveSubscriber: (id: string) => void;
  onUpdateSiteSettings: (patch: Partial<SiteSettings>) => void;
  onSyncCloud: () => Promise<boolean>;
  onResetAdmin: () => void;
  onNavigate: (route: RoutePath) => void;
}

function downloadTextFile(filename: string, content: string, mime = 'text/plain') {
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // ignore download failure
  }
}

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  queuedDrops,
  bookedAds,
  registeredUsers,
  payments,
  subscribers,
  auditLogs,
  searchLogs,
  siteSettings,
  categories,
  releasedUntil,
  theme,
  onChangeTheme,
  onAddTool,
  onUpdateTool,
  onDeleteTool,
  onBulkUpdateTools,
  onBulkDeleteTools,
  onReleaseNextBatch,
  onAddAd,
  onUpdateAd,
  onLoadDemoAds,
  onRemoveAd,
  onUpdateUser,
  onDeleteUser,
  onAddPayment,
  onUpdatePaymentStatus,
  onDeletePayment,
  onSeedAllVotes,
  onAddSubscriber,
  onRemoveSubscriber,
  onUpdateSiteSettings,
  onSyncCloud,
  onResetAdmin,
  onNavigate,
}) => {
  const [storedHash, setStoredHash] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ADMIN_HASH_KEY);
    } catch {
      return null;
    }
  });
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return (
        sessionStorage.getItem(ADMIN_SESSION_KEY) === '1' &&
        Boolean(localStorage.getItem(ADMIN_HASH_KEY))
      );
    } catch {
      return false;
    }
  });

  // Auth Gate Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginConfirmPass, setLoginConfirmPass] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Admin Console Navigation & Notice
  const [tab, setTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Tools Catalog State
  const [toolQuery, setToolQuery] = useState('');
  const [toolCat, setToolCat] = useState('All');
  const [toolFilter, setToolFilter] = useState<'all' | 'boosted' | 'verified'>('all');
  const [visibleTools, setVisibleTools] = useState(25);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTool, setEditingTool] = useState<LaunchProduct | null>(null);

  // Add Tool Form State
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newCategory, setNewCategory] = useState(
    categories.find((c) => c !== 'All') || 'DevTools'
  );
  const [newPricing, setNewPricing] = useState<'Free' | 'Freemium' | 'Paid'>('Freemium');
  const [newBoosted, setNewBoosted] = useState(false);
  const [newVerified, setNewVerified] = useState(true);

  // Submissions / Moderation State
  const [subFilter, setSubFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [rejectDraftId, setRejectDraftId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Users Manager State
  const [userQuery, setUserQuery] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | 'user' | 'maker' | 'admin' | 'banned'>('all');

  // Payments Manager State
  const [showAddPayForm, setShowAddPayForm] = useState(false);
  const [payEmail, setPayEmail] = useState('');
  const [payPlan, setPayPlan] = useState<PaymentRecord['plan']>('boost');
  const [payLabel, setPayLabel] = useState('');
  const [payAmount, setPayAmount] = useState('4.99');

  // Ads Manager State
  const [adSpot, setAdSpot] = useState<AdSpotType>('sidebar');
  const [adBrand, setAdBrand] = useState('');
  const [adHeadline, setAdHeadline] = useState('');
  const [adUrl, setAdUrl] = useState('');
  const [adCta, setAdCta] = useState('Try now');
  const [adStatusFilter, setAdStatusFilter] = useState<'all' | 'approved' | 'pending' | 'rejected'>('all');

  // Subscribers Manager State
  const [subSearch, setSubSearch] = useState('');
  const [newSubEmail, setNewSubEmail] = useState('');

  // Settings & Cloud DB State
  const initialCfg = getSupabaseConfig();
  const [sbUrl, setSbUrl] = useState(initialCfg.url);
  const [sbAnonKey, setSbAnonKey] = useState(initialCfg.anonKey);
  const [sbStatusMsg, setSbStatusMsg] = useState<string | null>(null);
  const [sbTesting, setSbTesting] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const normalizedEmail = loginEmail.trim().toLowerCase();
    if (normalizedEmail !== OWNER_ADMIN_EMAIL) {
      setAuthError(
        `Access denied: Only verified owner (${OWNER_ADMIN_EMAIL}) can unlock Admin.`
      );
      return;
    }
    if (loginPass.length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }

    const digest = await sha256Hex(`${normalizedEmail}:${loginPass}`);
    if (!storedHash) {
      if (loginPass !== loginConfirmPass) {
        setAuthError('Passcodes do not match.');
        return;
      }
      try {
        localStorage.setItem(ADMIN_HASH_KEY, digest);
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // ignore storage error
      }
      setStoredHash(digest);
      setUnlocked(true);
      setLoginPass('');
      setLoginConfirmPass('');
      return;
    }

    if (digest !== storedHash) {
      setAuthError('Incorrect owner passcode.');
      return;
    }

    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setUnlocked(true);
    setLoginPass('');
  };

  const handleLockAdmin = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setUnlocked(false);
    setLoginPass('');
  };

  const upcomingQueue = useMemo(
    () => queuedDrops.filter((d) => d.launchedAt > releasedUntil),
    [queuedDrops, releasedUntil]
  );

  const groupedQueue = useMemo(() => {
    const map = new Map<string, LaunchProduct[]>();
    for (const item of upcomingQueue) {
      const list = map.get(item.launchedAt) || [];
      list.push(item);
      map.set(item.launchedAt, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [upcomingQueue]);

  const customSubmissions = useMemo(
    () =>
      products.filter(
        (p) => p.id.startsWith('custom-') || p.id.startsWith('admin-') || p.moderationStatus === 'pending'
      ),
    [products]
  );

  const pendingSubmissionsCount = useMemo(
    () => products.filter((p) => p.moderationStatus === 'pending').length,
    [products]
  );

  const pendingAds = useMemo(
    () => bookedAds.filter((a) => a.status === 'pending'),
    [bookedAds]
  );
  const activeApprovedAds = useMemo(
    () => bookedAds.filter((a) => a.status !== 'pending' && a.status !== 'rejected'),
    [bookedAds]
  );

  const filteredSubmissions = useMemo(() => {
    if (subFilter === 'all') return customSubmissions;
    return customSubmissions.filter((item) => {
      const st = item.moderationStatus || 'approved';
      return st === subFilter;
    });
  }, [customSubmissions, subFilter]);

  const paidRevenueUsd = useMemo(
    () =>
      payments
        .filter((p) => p.status === 'paid')
        .reduce((sum, p) => sum + Number(p.amountUsd || 0), 0),
    [payments]
  );

  const pendingRevenueUsd = useMemo(
    () =>
      payments
        .filter((p) => p.status === 'pending')
        .reduce((sum, p) => sum + Number(p.amountUsd || 0), 0),
    [payments]
  );

  const totalVotes = useMemo(
    () => products.reduce((s, p) => s + p.votes, 0),
    [products]
  );
  const totalVisits = useMemo(
    () => products.reduce((s, p) => s + p.visits, 0),
    [products]
  );
  const boostedCount = useMemo(
    () => products.filter((p) => p.boosted).length,
    [products]
  );

  const topCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [products]);

  const topClickedTools = useMemo(
    () => [...products].sort((a, b) => b.visits - a.visits).slice(0, 8),
    [products]
  );

  const topVotedTools = useMemo(
    () => [...products].sort((a, b) => b.votes - a.votes).slice(0, 8),
    [products]
  );

  const suspiciousLinks = useMemo(
    () =>
      products.filter(
        (p) => !p.url || !p.url.startsWith('http') || !p.domain.includes('.')
      ),
    [products]
  );

  const filteredTools = useMemo(() => {
    const q = toolQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (toolCat !== 'All' && p.category !== toolCat) return false;
      if (toolFilter === 'boosted' && !p.boosted) return false;
      if (toolFilter === 'verified' && !p.verified) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.domain.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.tagline.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [products, toolQuery, toolCat, toolFilter]);

  const filteredUsers = useMemo(() => {
    const q = userQuery.trim().toLowerCase();
    return registeredUsers.filter((u) => {
      if (userRoleFilter === 'banned' && u.status !== 'banned') return false;
      if (
        userRoleFilter !== 'all' &&
        userRoleFilter !== 'banned' &&
        u.role !== userRoleFilter
      ) {
        return false;
      }
      if (
        q &&
        !u.email.toLowerCase().includes(q) &&
        !u.name.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [registeredUsers, userQuery, userRoleFilter]);

  const filteredSubscribers = useMemo(() => {
    const q = subSearch.trim().toLowerCase();
    if (!q) return subscribers;
    return subscribers.filter(
      (s) => s.email.toLowerCase().includes(q) || s.source.toLowerCase().includes(q)
    );
  }, [subscribers, subSearch]);

  const handleCreateTool = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newName.trim();
    const rawUrl = newUrl.trim();
    if (!trimmedName || !rawUrl) return;
    const formattedUrl = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    let domain = rawUrl;
    try {
      domain = new URL(formattedUrl).hostname.replace(/^www\./, '');
    } catch {
      // keep raw
    }
    const slug = `${trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;
    const tool: LaunchProduct = {
      id: `admin-${Date.now()}`,
      slug,
      name: trimmedName,
      tagline: newTagline.trim() || `${trimmedName} — AI software on AIRABoost`,
      description:
        newTagline.trim() ||
        `${trimmedName} is listed on the AIRABoost daily AI directory.`,
      category: newCategory,
      domain,
      url: formattedUrl,
      visits: 0,
      votes: 0,
      makerName: domain,
      makerInitial: trimmedName.charAt(0).toUpperCase() || 'A',
      makerColor: '#0367FC',
      boosted: newBoosted,
      verified: newVerified,
      week: 49,
      year: new Date().getUTCFullYear(),
      logoBg: '#0367FC',
      logoFg: '#FFFFFF',
      logoIcon: trimmedName.charAt(0).toUpperCase() || 'A',
      launchedAt: releasedUntil,
      pricing: newPricing,
      tags: [newCategory],
      moderationStatus: 'approved',
    };
    onAddTool(tool);
    setNewName('');
    setNewUrl('');
    setNewTagline('');
    setNewBoosted(false);
    setShowAddForm(false);
    flashNotice(`Added "${tool.name}" to the live directory!`);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTool) return;
    onUpdateTool(editingTool.id, {
      name: editingTool.name,
      tagline: editingTool.tagline,
      category: editingTool.category,
      pricing: editingTool.pricing,
      url: editingTool.url,
      votes: Math.max(0, Number(editingTool.votes || 0)),
      visits: Math.max(0, Number(editingTool.visits || 0)),
      boosted: editingTool.boosted,
      verified: editingTool.verified,
    });
    flashNotice(`Updated "${editingTool.name}"!`);
    setEditingTool(null);
  };

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adBrand.trim()) return;
    const ad: BookedAd = {
      id: `admin-ad-${Date.now()}`,
      spot: adSpot,
      brandName: adBrand.trim(),
      headline: adHeadline.trim() || 'Explore our AI product on AIRABoost.',
      url: adUrl.trim() || 'https://airaboost.vercel.app',
      ctaText: adCta.trim() || 'Try now',
      weekLabel: adSpot === 'floating' ? '30 Days (1 Month)' : '7-Day Active Slot',
      startDate: getTodayDateIST(),
      durationDays: adSpot === 'floating' ? 30 : 7,
      ownerEmail: OWNER_ADMIN_EMAIL,
      status: 'approved',
      createdAt: new Date().toISOString(),
    };
    onAddAd(ad);
    setAdBrand('');
    setAdHeadline('');
    setAdUrl('');
    const spotLabels: Record<AdSpotType, string> = {
      sidebar: 'Right Sidebar',
      featured: 'Feed Spotlight',
      floating: 'Floating 15s Corner Ad',
      subpage: 'Sub-Pages Banner',
    };
    flashNotice(`Published "${ad.brandName}" (${spotLabels[adSpot]})!`);
  };

  const handleCreateManualPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = payEmail.trim().toLowerCase();
    const amt = parseFloat(payAmount) || 0;
    if (!cleanEmail || amt <= 0) return;
    const rec: PaymentRecord = {
      id: `pay-${Date.now()}`,
      orderNumber: `MAN-${Date.now().toString().slice(-6)}`,
      userEmail: cleanEmail,
      plan: payPlan,
      itemLabel: payLabel.trim() || `${payPlan} placement`,
      amountUsd: amt,
      status: 'paid',
      gateway: 'manual',
      createdAt: new Date().toISOString(),
    };
    onAddPayment(rec);
    setPayEmail('');
    setPayLabel('');
    setShowAddPayForm(false);
    flashNotice(`Recorded manual payment ${rec.orderNumber} ($${amt.toFixed(2)}).`);
  };

  const handleAddSubscriberManual = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newSubEmail.trim().toLowerCase();
    if (!clean || !clean.includes('@')) return;
    onAddSubscriber({
      id: `sub-${Date.now()}`,
      email: clean,
      source: 'Admin Manual',
      status: 'active',
      subscribedAt: new Date().toISOString(),
    });
    setNewSubEmail('');
    flashNotice(`Added subscriber ${clean}.`);
  };

  /* ================ 1. STANDALONE OWNER LOCK GATE ================ */
  if (!unlocked) {
    return (
      <div className="min-h-dvh w-full bg-[#161616] text-white flex flex-col justify-between p-4 sm:p-6">
        <div className="max-w-md w-full mx-auto flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to public site</span>
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
            <Lock className="w-3 h-3" />
            OWNER ONLY
          </span>
        </div>

        <div className="max-w-md w-full mx-auto rounded-2xl border border-[#2c2c34] bg-[#1e1e23] p-6 sm:p-7 space-y-5 shadow-2xl">
          <div className="flex items-center gap-3">
            <AiraBoostLogo size={38} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[18px] font-extrabold tracking-tight">
                  <span>AIRA</span>
                  <span className="text-[#0367FC]">Boost</span>
                </span>
                <span className="rounded bg-[#0367FC] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
                  ADMIN
                </span>
              </div>
              <p className="text-[12px] text-white/60 mt-0.5">
                {storedHash
                  ? 'Unlock restricted owner control console'
                  : 'First-time owner passcode setup'}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#0367FC]/35 bg-[#0367FC]/10 p-3 flex items-start gap-2.5 text-[12px] text-white/80 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-[#D2F801] shrink-0 mt-0.5" />
            <span>
              Public users cannot access this dashboard from the site menu. Only the verified owner account can unlock Admin tools.
            </span>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2.5 text-[12px] font-medium text-red-300"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminAuthSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11.5px] font-medium text-white/75 mb-1"
              >
                Verified Owner Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="owner@email.com"
                className="w-full h-10 rounded-xl border border-[#32323a] bg-[#161616] px-3 text-[13px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0367FC]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-[11.5px] font-medium text-white/75 mb-1"
              >
                {storedHash ? 'Owner Passcode' : 'Create Owner Passcode (min 6 chars)'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={6}
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••"
                className="w-full h-10 rounded-xl border border-[#32323a] bg-[#161616] px-3 text-[13px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0367FC]"
              />
            </div>

            {!storedHash && (
              <div>
                <label
                  htmlFor="admin-passcode-confirm"
                  className="block text-[11.5px] font-medium text-white/75 mb-1"
                >
                  Confirm Passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={loginConfirmPass}
                  onChange={(e) => setLoginConfirmPass(e.target.value)}
                  placeholder="••••••"
                  className="w-full h-10 rounded-xl border border-[#32323a] bg-[#161616] px-3 text-[13px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#0367FC]"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-[#D2F801]" />
              <span>{storedHash ? 'Unlock Admin Console' : 'Set Passcode & Enter Admin'}</span>
            </button>
          </form>
        </div>

        <div className="text-center text-[11px] text-white/40 pb-2">
          AIRABoost Dedicated Admin Console · Separate from public directory
        </div>
      </div>
    );
  }

  /* ================ 2. DEDICATED STANDALONE ADMIN CONSOLE ================ */
  const cloudConfig = getSupabaseConfig();
  const isCloudConnected = Boolean(cloudConfig.url && cloudConfig.anonKey);

  const navGroups: {
    group: string;
    items: {
      id: AdminTab;
      label: string;
      badge?: string;
      highlight?: boolean;
      icon: React.ComponentType<{ className?: string }>;
    }[];
  }[] = [
    {
      group: 'DIRECTORY',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'tools', label: 'Tools Catalog', badge: `${products.length}`, icon: FolderKanban },
        {
          id: 'submissions',
          label: 'Approvals Queue',
          badge: `${pendingSubmissionsCount}`,
          highlight: pendingSubmissionsCount > 0,
          icon: Inbox,
        },
        { id: 'queue', label: 'Daily +30 Queue', badge: `${upcomingQueue.length}`, icon: CalendarClock },
      ],
    },
    {
      group: 'BUSINESS & USERS',
      items: [
        { id: 'users', label: 'Users & Accounts', badge: `${registeredUsers.length}`, icon: Users },
        { id: 'payments', label: 'Payments & Revenue', badge: `$${paidRevenueUsd.toFixed(0)}`, icon: CreditCard },
        {
          id: 'ads',
          label: 'Ads & Sponsors',
          badge: pendingAds.length > 0 ? `${activeApprovedAds.length} · ${pendingAds.length} pending` : `${activeApprovedAds.length}`,
          highlight: pendingAds.length > 0,
          icon: Megaphone,
        },
        { id: 'subscribers', label: 'Subscribers', badge: `${subscribers.length}`, icon: Mail },
      ],
    },
    {
      group: 'SYSTEM',
      items: [
        { id: 'analytics', label: 'Analytics & Audit', badge: `${auditLogs.length}`, icon: Activity },
        { id: 'settings', label: 'Settings & Cloud DB', icon: Settings },
      ],
    },
  ];

  const allTabLabels: Record<AdminTab, string> = {
    overview: 'Overview',
    tools: 'Tools Catalog',
    submissions: 'Approvals Queue',
    queue: 'Daily +30 Queue',
    users: 'Users & Accounts',
    payments: 'Payments & Revenue',
    ads: 'Ads & Sponsors',
    subscribers: 'Newsletter Subscribers',
    analytics: 'Analytics & Audit Logs',
    settings: 'Settings & Cloud Database',
  };

  const renderSidebarBody = () => (
    <div className="flex flex-col justify-between h-full p-4 overflow-y-auto">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <AiraBoostLogo size={30} />
            <div className="min-w-0">
              <div className="text-[16px] font-extrabold tracking-tight leading-none">
                <span className="text-white">AIRA</span>
                <span className="text-[#0367FC]">Boost</span>
              </div>
              <div className="mt-1 inline-flex items-center gap-1 rounded bg-[#D2F801] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#161616]">
                ADMIN CONSOLE
              </div>
            </div>
          </div>
          {mobileMenuOpen && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close admin menu"
              className="lg:hidden p-1 rounded-lg text-white/60 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <nav className="space-y-4" aria-label="Admin navigation">
          {navGroups.map((grp) => (
            <div key={grp.group} className="space-y-1">
              <div className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                {grp.group}
              </div>
              {grp.items.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[12.5px] transition-colors ${
                      active
                        ? 'bg-[#0367FC] text-white font-semibold shadow-xs'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                          active
                            ? 'bg-[#D2F801] text-[#161616]'
                            : item.highlight
                              ? 'bg-amber-400 text-[#161616]'
                              : 'bg-white/10 text-white/75'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="space-y-1.5 pt-4 mt-4 border-t border-white/10">
        <div className="px-2 pb-1">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/45 font-semibold">
            <span>Verified Owner</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                isCloudConnected
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-amber-500/20 text-amber-300'
              }`}
            >
              {isCloudConnected ? 'CLOUD DB' : 'LOCAL DB'}
            </span>
          </div>
          <div className="text-[11.5px] text-white/85 truncate mt-0.5">
            {OWNER_ADMIN_EMAIL}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChangeTheme(isDark ? 'light' : 'dark')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] text-white/75 hover:bg-white/10 hover:text-white transition-colors"
        >
          {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{isDark ? 'Switch to Light UI' : 'Switch to Dark UI'}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] text-white/75 hover:bg-white/10 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </span>
        </button>

        <button
          type="button"
          onClick={handleLockAdmin}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-medium text-red-300 hover:bg-red-500/15 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Lock Admin Session</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh app-bg flex">
      {/* Standalone Desktop Admin Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#161616] text-white border-r border-[#2a2a32] sticky top-0 h-dvh">
        {renderSidebarBody()}
      </aside>

      {/* Mobile Drawer Admin Sidebar */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-xs flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 max-w-[82vw] bg-[#161616] text-white h-full border-r border-[#2a2a32]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarBody()}
          </aside>
        </div>
      )}

      {/* Full-Width Standalone Admin Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-30 h-14 border-b border-line bg-surface/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-1.5 rounded-lg border border-line text-ink hover:bg-sunk"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-[16px] sm:text-[18px] font-bold text-ink truncate">
              {allTabLabels[tab]}
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] px-2.5 py-0.5 text-[10.5px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0367FC]" />
              Owner Authenticated
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const res = onReleaseNextBatch();
                if (res) {
                  flashNotice(`Released ${res.count} new AI tools for ${res.date}!`);
                } else {
                  flashNotice('All scheduled tools have already been released.');
                }
              }}
              className="h-8.5 px-3 rounded-lg bg-[#D2F801] text-[#161616] text-[11.5px] font-bold inline-flex items-center gap-1.5 hover:brightness-95 transition"
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Release +30 Now</span>
              <span className="sm:hidden">+30</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('tools');
                setShowAddForm(true);
              }}
              className="h-8.5 px-3 rounded-lg bg-[#0367FC] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 hover:bg-[#0255d4] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tool</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const overrides = (() => {
                  try {
                    return JSON.parse(localStorage.getItem('pb_admin_overrides') || '{}');
                  } catch {
                    return {};
                  }
                })();
                downloadTextFile(
                  `airaboost-admin-export-${releasedUntil}.json`,
                  JSON.stringify(
                    {
                      releasedUntil,
                      totalLive: products.length,
                      registeredUsers,
                      payments,
                      subscribers,
                      bookedAds,
                      siteSettings,
                      overrides,
                    },
                    null,
                    2
                  ),
                  'application/json'
                );
                flashNotice('Exported full Admin JSON backup.');
              }}
              className="hidden sm:inline-flex h-8.5 px-3 rounded-lg border border-line bg-surface text-ink text-[11.5px] font-medium items-center gap-1.5 hover:bg-sunk transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {notice && (
            <div className="rounded-xl border border-[#0367FC]/40 bg-[#ebf3ff] dark:bg-[#0c1e3a] px-4 py-2.5 text-[12.5px] font-medium text-ink flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0367FC] shrink-0" />
                {notice}
              </span>
              <button type="button" onClick={() => setNotice(null)} className="text-muted hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ==================== OVERVIEW TAB ==================== */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {!isCloudConnected && (
                <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Database className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-[12.5px] text-ink">
                      <strong>Local Browser Storage Mode:</strong> Public visitor signups on other phones won&apos;t appear here until you connect your free <strong>Supabase Cloud Database</strong> in Settings.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab('settings')}
                    className="h-8.5 px-3.5 rounded-lg bg-[#161616] text-white text-[11.5px] font-semibold shrink-0 hover:opacity-90"
                  >
                    Connect Cloud DB →
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-2xl border border-line bg-surface p-4 shadow-2xs">
                  <div className="text-[11.5px] text-muted font-medium">Live AI Tools</div>
                  <div className="text-[26px] font-extrabold text-ink mt-1 tabular-nums">
                    {products.length.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {boostedCount} boosted · {upcomingQueue.length.toLocaleString()} queued
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-4 shadow-2xs">
                  <div className="text-[11.5px] text-muted font-medium">Pending Approvals</div>
                  <div className="text-[26px] font-extrabold text-ink mt-1 tabular-nums">
                    {pendingSubmissionsCount + pendingAds.length}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {pendingSubmissionsCount} tools · {pendingAds.length} ads waiting
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-4 shadow-2xs">
                  <div className="text-[11.5px] text-muted font-medium">Registered Users</div>
                  <div className="text-[26px] font-extrabold text-ink mt-1 tabular-nums">
                    {registeredUsers.length}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {subscribers.length} newsletter subscribers
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-4 shadow-2xs">
                  <div className="text-[11.5px] text-muted font-medium">Revenue (Paid / Pending)</div>
                  <div className="text-[26px] font-extrabold text-ink mt-1 tabular-nums">
                    ${paidRevenueUsd.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    ${pendingRevenueUsd.toFixed(2)} pending · {totalVotes} votes · {totalVisits} clicks
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-ink">
                      <BarChart3 className="w-4 h-4 text-[#0367FC]" />
                      <span>Top live categories</span>
                    </div>
                    <span className="text-[11px] text-muted">{products.length} tools indexed</span>
                  </div>
                  <div className="space-y-3">
                    {topCategories.map(([cat, count]) => {
                      const pct = Math.max(8, Math.round((count / (topCategories[0]?.[1] || 1)) * 100));
                      return (
                        <div key={cat} className="space-y-1">
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="font-medium text-ink">{cat}</span>
                            <span className="text-muted tabular-nums">{count} tools</span>
                          </div>
                          <div className="h-2 rounded-full bg-sunk overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#0367FC]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[14px] font-bold text-ink">
                        <Activity className="w-4 h-4 text-[#0367FC]" />
                        <span>Recent Activity Logs</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab('analytics')}
                        className="text-[11px] text-[#0367FC] hover:underline font-semibold"
                      >
                        View all →
                      </button>
                    </div>
                    {auditLogs.length === 0 ? (
                      <p className="text-[12px] text-muted py-4">
                        Actions like signups, tool submissions, approvals, and ad bookings appear here live.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {auditLogs.slice(0, 6).map((log) => (
                          <div key={log.id} className="rounded-xl border border-line p-2.5 text-[11.5px]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-ink truncate">{log.action}</span>
                              <span className="text-[10px] text-muted shrink-0">
                                {new Date(log.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                            <div className="text-muted truncate mt-0.5">
                              {log.target} · {log.details}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-3 border-t border-line">
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="w-full h-9 rounded-xl bg-[#0367FC] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#0255d4]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Public Directory</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TOOLS CATALOG TAB ==================== */}
          {tab === 'tools' && (
            <div className="space-y-4">
              {showAddForm && (
                <form
                  onSubmit={handleCreateTool}
                  className="rounded-2xl border border-[#0367FC]/40 bg-surface p-5 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-bold text-ink">Add New AI Tool</h2>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-muted hover:text-ink"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Tool name (e.g. Lovable)"
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                    <input
                      type="text"
                      required
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://toolwebsite.com"
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none"
                    >
                      {categories.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={newTagline}
                      onChange={(e) => setNewTagline(e.target.value)}
                      placeholder="Short one-line description"
                      className="sm:col-span-2 h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    />
                    <select
                      value={newPricing}
                      onChange={(e) => setNewPricing(e.target.value as 'Free' | 'Freemium' | 'Paid')}
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none"
                    >
                      <option value="Freemium">Freemium</option>
                      <option value="Free">Free</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-[12.5px] text-ink">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newBoosted}
                          onChange={(e) => setNewBoosted(e.target.checked)}
                          className="accent-[#0367FC]"
                        />
                        Featured Boost
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newVerified}
                          onChange={(e) => setNewVerified(e.target.checked)}
                          className="accent-[#0367FC]"
                        />
                        Verified Badge
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="h-9 px-4 rounded-xl bg-[#0367FC] text-white text-[12.5px] font-semibold hover:bg-[#0255d4]"
                    >
                      Publish Tool Now
                    </button>
                  </div>
                </form>
              )}

              {/* Bulk Actions Bar */}
              {selectedIds.length > 0 && (
                <div className="rounded-xl border border-[#0367FC]/40 bg-[#ebf3ff] dark:bg-[#0c1e3a] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-ink">
                    {selectedIds.length} tool(s) selected
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onBulkUpdateTools(selectedIds, { verified: true });
                        flashNotice(`Verified ${selectedIds.length} selected tools.`);
                        setSelectedIds([]);
                      }}
                      className="h-7.5 px-2.5 rounded-lg bg-surface border border-line text-[11.5px] font-semibold text-ink hover:bg-sunk"
                    >
                      Bulk Verify
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onBulkUpdateTools(selectedIds, { boosted: true });
                        flashNotice(`Boosted ${selectedIds.length} selected tools.`);
                        setSelectedIds([]);
                      }}
                      className="h-7.5 px-2.5 rounded-lg bg-[#0367FC] text-white text-[11.5px] font-semibold hover:bg-[#0255d4]"
                    >
                      Bulk Boost
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onBulkDeleteTools(selectedIds);
                        flashNotice(`Deleted ${selectedIds.length} selected tools.`);
                        setSelectedIds([]);
                      }}
                      className="h-7.5 px-2.5 rounded-lg bg-red-600 text-white text-[11.5px] font-semibold hover:bg-red-700"
                    >
                      Bulk Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="text-[11.5px] text-muted hover:text-ink underline ml-1"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}

              {/* Search & Filter Toolbar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={toolQuery}
                    onChange={(e) => {
                      setToolQuery(e.target.value);
                      setVisibleTools(25);
                    }}
                    placeholder="Search live catalog by name, domain, category…"
                    className="w-full h-10 rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                  />
                </div>
                <select
                  value={toolCat}
                  onChange={(e) => {
                    setToolCat(e.target.value);
                    setVisibleTools(25);
                  }}
                  className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <div className="flex rounded-xl border border-line bg-surface p-0.5 text-[11.5px]">
                  {(['all', 'boosted', 'verified'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setToolFilter(f)}
                      className={`px-2.5 py-1.5 rounded-lg capitalize font-medium ${
                        toolFilter === f ? 'bg-[#0367FC] text-white' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tools Table */}
              <div className="rounded-2xl border border-line bg-surface overflow-hidden">
                <div className="px-4 py-2.5 border-b border-line bg-sunk/60 flex items-center justify-between text-[11.5px] text-muted">
                  <span>
                    Showing {Math.min(visibleTools, filteredTools.length)} of {filteredTools.length} tools
                  </span>
                  <div className="flex items-center gap-3">
                    {onSeedAllVotes && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = onSeedAllVotes();
                          flashNotice(`Seeded realistic votes across ${updated} tools!`);
                        }}
                        className="rounded-lg bg-[#D2F801] text-[#161616] px-2.5 py-1 text-[11px] font-bold hover:brightness-95"
                      >
                        Seed Votes (All Tools)
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const shown = filteredTools.slice(0, visibleTools).map((t) => t.id);
                        setSelectedIds((prev) =>
                          prev.length === shown.length ? [] : shown
                        );
                      }}
                      className="text-[#0367FC] hover:underline font-medium"
                    >
                      {selectedIds.length > 0 ? 'Unselect visible' : 'Select visible'}
                    </button>
                    <span>Click Boost / Verify / Edit / Delete</span>
                  </div>
                </div>
                <div className="divide-y divide-line">
                  {filteredTools.slice(0, visibleTools).map((tool) => {
                    const checked = selectedIds.includes(tool.id);
                    return (
                      <div
                        key={tool.id}
                        className="px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-sunk/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <input
                            type="checkbox"
                            checked={checked}
                            aria-label={`Select ${tool.name}`}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                prev.includes(tool.id)
                                  ? prev.filter((id) => id !== tool.id)
                                  : [...prev, tool.id]
                              )
                            }
                            className="w-4 h-4 accent-[#0367FC] shrink-0"
                          />
                          <ProductLogoTile
                            name={tool.name}
                            bg={tool.logoBg}
                            fg={tool.logoFg}
                            icon={tool.logoIcon}
                            domain={tool.domain}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[13.5px] font-semibold text-ink truncate">
                                {tool.name}
                              </span>
                              {tool.verified && <VerifiedBadge />}
                              {tool.boosted && (
                                <span className="rounded bg-[#0367FC]/15 text-[#0367FC] dark:text-[#66a3ff] px-1.5 py-0.5 text-[9.5px] font-bold">
                                  BOOST
                                </span>
                              )}
                              {tool.moderationStatus === 'pending' && (
                                <span className="rounded bg-amber-500/15 text-amber-600 dark:text-amber-300 px-1.5 py-0.5 text-[9.5px] font-bold">
                                  PENDING
                                </span>
                              )}
                            </div>
                            <div className="text-[11.5px] text-muted truncate">
                              {tool.category} · {tool.domain} · {tool.launchedAt} · {tool.votes} votes
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateTool(tool.id, { boosted: !tool.boosted });
                              flashNotice(
                                `${tool.name} ${!tool.boosted ? 'boosted' : 'unboosted'}.`
                              );
                            }}
                            title="Toggle Featured Boost"
                            className={`h-8 px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                              tool.boosted
                                ? 'border-[#0367FC] bg-[#0367FC] text-white'
                                : 'border-line bg-surface text-ink-soft hover:bg-sunk'
                            }`}
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>Boost</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onUpdateTool(tool.id, { verified: !tool.verified });
                              flashNotice(
                                `${tool.name} ${!tool.verified ? 'verified' : 'unverified'}.`
                              );
                            }}
                            title="Toggle Verified Badge"
                            className={`h-8 px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                              tool.verified
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                                : 'border-line bg-surface text-ink-soft hover:bg-sunk'
                            }`}
                          >
                            <ShieldCheck className="w-3 h-3" />
                            <span>Verify</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingTool(tool)}
                            aria-label={`Edit ${tool.name}`}
                            className="h-8 w-8 rounded-lg border border-line bg-surface text-muted hover:text-ink hover:bg-sunk inline-flex items-center justify-center"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onDeleteTool(tool.id);
                              flashNotice(`Removed "${tool.name}" from directory.`);
                            }}
                            aria-label={`Delete ${tool.name}`}
                            className="h-8 w-8 rounded-lg border border-line bg-surface text-red-500 hover:bg-red-500/10 inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {filteredTools.length > visibleTools && (
                  <div className="p-3 border-t border-line text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleTools((v) => v + 25)}
                      className="rounded-lg border border-line px-4 py-1.5 text-[12px] font-semibold text-ink hover:bg-sunk"
                    >
                      Show 25 more ({filteredTools.length - visibleTools} remaining)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== APPROVALS / SUBMISSIONS TAB ==================== */}
          {tab === 'submissions' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-bold text-ink">
                    Moderation &amp; Submissions Queue ({customSubmissions.length})
                  </h2>
                  <p className="text-[12px] text-muted mt-0.5">
                    Review tools submitted via /submit before publishing to the live directory.
                  </p>
                </div>
                <div className="flex rounded-xl border border-line bg-sunk/60 p-0.5 text-[11.5px]">
                  {(['pending', 'approved', 'rejected', 'all'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setSubFilter(f)}
                      className={`px-3 py-1.5 rounded-lg capitalize font-semibold ${
                        subFilter === f ? 'bg-[#0367FC] text-white' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {filteredSubmissions.length === 0 ? (
                <div className="rounded-2xl border border-line bg-surface p-8 text-center text-[13px] text-muted">
                  No <strong>{subFilter}</strong> submissions right now. Tools submitted via <code>/submit</code> appear here for review.
                </div>
              ) : (
                <div className="rounded-2xl border border-line bg-surface divide-y divide-line">
                  {filteredSubmissions.map((item) => {
                    const status = item.moderationStatus || 'approved';
                    return (
                      <div key={item.id} className="p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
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
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[13.5px] font-bold text-ink">{item.name}</span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                    status === 'pending'
                                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                      : status === 'rejected'
                                        ? 'bg-red-500/15 text-red-600 dark:text-red-300'
                                        : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                  }`}
                                >
                                  {status}
                                </span>
                                {item.boosted && (
                                  <span className="rounded bg-[#0367FC] text-white px-1.5 py-0.5 text-[9.5px] font-bold">
                                    PAID BOOST
                                  </span>
                                )}
                              </div>
                              <div className="text-[11.5px] text-muted">
                                {item.category} · {item.url} · By {item.submittedByEmail || item.makerName} · {item.launchedAt}
                              </div>
                              <div className="text-[12px] text-ink-soft mt-1">{item.tagline}</div>
                              {item.rejectionReason && (
                                <div className="text-[11.5px] text-red-500 mt-0.5">
                                  Rejection note: {item.rejectionReason}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateTool(item.id, {
                                    moderationStatus: 'approved',
                                    verified: true,
                                    rejectionReason: undefined,
                                  });
                                  flashNotice(`Approved & published "${item.name}"!`);
                                }}
                                className="h-8 px-3 rounded-lg bg-emerald-600 text-white text-[11.5px] font-semibold inline-flex items-center gap-1 hover:bg-emerald-700"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Approve &amp; Publish</span>
                              </button>
                            )}
                            {status !== 'rejected' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setRejectDraftId(item.id);
                                  setRejectReason('');
                                }}
                                className="h-8 px-3 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[11.5px] font-semibold inline-flex items-center gap-1"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Reject</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteTool(item.id);
                                flashNotice(`Deleted "${item.name}".`);
                              }}
                              className="h-8 px-3 rounded-lg border border-line text-red-500 text-[11.5px] font-semibold hover:bg-red-500/10"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        {rejectDraftId === item.id && (
                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line">
                            <input
                              type="text"
                              value={rejectReason}
                              onChange={(e) => setRejectReason(e.target.value)}
                              placeholder="Reason for rejection (e.g. broken URL, spam, duplicate)..."
                              className="flex-1 min-w-[200px] h-9 rounded-lg border border-line bg-surface px-3 text-[12px] text-ink"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateTool(item.id, {
                                  moderationStatus: 'rejected',
                                  rejectionReason: rejectReason.trim() || 'Did not meet directory guidelines.',
                                });
                                setRejectDraftId(null);
                                flashNotice(`Rejected "${item.name}".`);
                              }}
                              className="h-9 px-3 rounded-lg bg-red-600 text-white text-[12px] font-semibold"
                            >
                              Confirm Reject
                            </button>
                            <button
                              type="button"
                              onClick={() => setRejectDraftId(null)}
                              className="h-9 px-3 rounded-lg border border-line text-[12px] text-muted"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== DAILY +30 QUEUE TAB ==================== */}
          {tab === 'queue' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-bold text-ink">
                    Scheduled Auto-Release Pipeline (+{siteSettings.dailyDropSize}/day balanced)
                  </h2>
                  <p className="text-[12.5px] text-muted mt-0.5">
                    {groupedQueue.length} upcoming days queued ({upcomingQueue.length.toLocaleString()} AI tools waiting). Active release date: <strong>{releasedUntil}</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const res = onReleaseNextBatch();
                    if (res) {
                      flashNotice(`Manually released ${res.count} tools for ${res.date}!`);
                    }
                  }}
                  className="h-9 px-4 rounded-xl bg-[#0367FC] text-white text-[12.5px] font-semibold hover:bg-[#0255d4]"
                >
                  Release Next Day (+30) Early
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {groupedQueue.slice(0, 12).map(([date, items]) => (
                  <div key={date} className="rounded-2xl border border-line bg-surface p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13.5px] font-bold text-ink tabular-nums">{date}</span>
                      <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                        +{items.length} tools
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {items.slice(0, 8).map((it) => (
                        <span
                          key={it.id}
                          className="rounded-md border border-line bg-sunk px-2 py-0.5 text-[11px] text-ink-soft"
                        >
                          {it.name}
                        </span>
                      ))}
                      {items.length > 8 && (
                        <span className="text-[11px] text-muted px-1">+{items.length - 8} more</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== USERS & ACCOUNTS TAB ==================== */}
          {tab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    placeholder="Search registered users by name or email…"
                    className="w-full h-10 rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                  />
                </div>
                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value as typeof userRoleFilter)}
                  className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                >
                  <option value="all">All accounts ({registeredUsers.length})</option>
                  <option value="user">Users</option>
                  <option value="maker">Makers</option>
                  <option value="admin">Admins</option>
                  <option value="banned">Banned</option>
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const csv = [
                      'id,name,email,role,status,provider,launches_count,joined_at',
                      ...registeredUsers.map((u) =>
                        [u.id, `"${u.name}"`, u.email, u.role, u.status, u.provider, u.launchesCount, u.joinedAt].join(',')
                      ),
                    ].join('\n');
                    downloadTextFile(`airaboost-users-${releasedUntil}.csv`, csv, 'text/csv');
                    flashNotice('Exported users CSV.');
                  }}
                  className="h-10 px-3.5 rounded-xl border border-line bg-surface text-[12px] font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-sunk"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
                {filteredUsers.map((u) => (
                  <div
                    key={u.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-sunk/40"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[13.5px] font-bold text-ink">{u.name}</span>
                        <span className="rounded-md bg-sunk border border-line px-2 py-0.5 text-[10px] font-bold uppercase text-ink-soft">
                          {u.role}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            u.status === 'banned'
                              ? 'bg-red-500/15 text-red-600 dark:text-red-300'
                              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          }`}
                        >
                          {u.status}
                        </span>
                        <span className="text-[10px] text-muted font-mono uppercase">
                          [{u.provider}]
                        </span>
                      </div>
                      <div className="text-[12px] text-muted mt-0.5">
                        {u.email} · {u.launchesCount} launches · Joined {u.joinedAt.slice(0, 10)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Role for ${u.email}`}
                        value={u.role}
                        disabled={u.email.toLowerCase() === OWNER_ADMIN_EMAIL}
                        onChange={(e) => {
                          onUpdateUser(u.id, {
                            role: e.target.value as RegisteredUser['role'],
                          });
                          flashNotice(`Updated ${u.email} role to ${e.target.value}.`);
                        }}
                        className="h-8 rounded-lg border border-line bg-surface px-2 text-[11.5px] text-ink disabled:opacity-50"
                      >
                        <option value="user">user</option>
                        <option value="maker">maker</option>
                        <option value="admin">admin</option>
                      </select>

                      {u.email.toLowerCase() !== OWNER_ADMIN_EMAIL && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              const nextStatus = u.status === 'banned' ? 'active' : 'banned';
                              onUpdateUser(u.id, { status: nextStatus });
                              flashNotice(
                                `${u.email} ${nextStatus === 'banned' ? 'suspended' : 'reactivated'}.`
                              );
                            }}
                            className={`h-8 px-2.5 rounded-lg border text-[11.5px] font-semibold inline-flex items-center gap-1 ${
                              u.status === 'banned'
                                ? 'border-emerald-500/40 text-emerald-600 dark:text-emerald-300'
                                : 'border-amber-500/40 text-amber-600 dark:text-amber-300'
                            }`}
                          >
                            <Ban className="w-3 h-3" />
                            <span>{u.status === 'banned' ? 'Unban' : 'Ban'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onDeleteUser(u.id);
                              flashNotice(`Removed ${u.email}.`);
                            }}
                            aria-label={`Remove ${u.email}`}
                            className="h-8 w-8 rounded-lg border border-line text-red-500 hover:bg-red-500/10 inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== PAYMENTS & REVENUE TAB ==================== */}
          {tab === 'payments' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <div className="text-[11.5px] text-muted">Confirmed Paid Revenue</div>
                  <div className="text-[24px] font-extrabold text-ink mt-1 tabular-nums">
                    ${paidRevenueUsd.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <div className="text-[11.5px] text-muted">Pending Checkout Orders</div>
                  <div className="text-[24px] font-extrabold text-ink mt-1 tabular-nums">
                    ${pendingRevenueUsd.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] text-muted">Total Orders</div>
                    <div className="text-[24px] font-extrabold text-ink mt-1 tabular-nums">
                      {payments.length}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowAddPayForm((v) => !v)}
                      className="h-8 px-3 rounded-lg bg-[#0367FC] text-white text-[11.5px] font-semibold"
                    >
                      + Log Payment
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const csv = [
                          'order_number,user_email,plan,item_label,amount_usd,status,gateway,created_at',
                          ...payments.map((p) =>
                            [p.orderNumber, p.userEmail, p.plan, `"${p.itemLabel}"`, p.amountUsd, p.status, p.gateway, p.createdAt].join(',')
                          ),
                        ].join('\n');
                        downloadTextFile(`airaboost-payments-${releasedUntil}.csv`, csv, 'text/csv');
                        flashNotice('Exported payments CSV.');
                      }}
                      className="h-8 px-3 rounded-lg border border-line bg-surface text-[11.5px] font-semibold text-ink"
                    >
                      Export CSV
                    </button>
                  </div>
                </div>
              </div>

              {showAddPayForm && (
                <form
                  onSubmit={handleCreateManualPayment}
                  className="rounded-2xl border border-[#0367FC]/40 bg-surface p-4 space-y-3"
                >
                  <div className="text-[13.5px] font-bold text-ink">Log Manual / Offline Order</div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="email"
                      required
                      value={payEmail}
                      onChange={(e) => setPayEmail(e.target.value)}
                      placeholder="customer@email.com"
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                    <select
                      value={payPlan}
                      onChange={(e) => setPayPlan(e.target.value as PaymentRecord['plan'])}
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    >
                      <option value="boost">Launch Boost</option>
                      <option value="featured_ad">Featured Ad</option>
                      <option value="sidebar_ad">Sidebar Ad</option>
                    </select>
                    <input
                      type="text"
                      value={payLabel}
                      onChange={(e) => setPayLabel(e.target.value)}
                      placeholder="Item description"
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      placeholder="Amount USD"
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddPayForm(false)}
                      className="h-8 px-3 rounded-lg border border-line text-[12px] text-muted"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-8 px-4 rounded-lg bg-[#0367FC] text-white text-[12px] font-semibold"
                    >
                      Save Paid Order
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
                {payments.length === 0 ? (
                  <div className="p-8 text-center text-[13px] text-muted">
                    No Boost or Sponsor orders recorded yet. Orders from <code>/submit</code> (Boost) and <code>/sponsor</code> appear here automatically.
                  </div>
                ) : (
                  payments.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[12px] font-bold text-ink">{p.orderNumber}</span>
                          <span className="text-[13.5px] font-bold text-ink">{p.itemLabel}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              p.status === 'paid'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                : p.status === 'refunded'
                                  ? 'bg-red-500/15 text-red-600 dark:text-red-300'
                                  : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                            }`}
                          >
                            {p.status}
                          </span>
                        </div>
                        <div className="text-[12px] text-muted mt-0.5">
                          {p.userEmail} · Plan: {p.plan} · Gateway: {p.gateway} · {p.createdAt.slice(0, 10)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[15px] font-extrabold text-ink tabular-nums mr-2">
                          ${Number(p.amountUsd).toFixed(2)}
                        </span>
                        {p.status !== 'paid' && (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdatePaymentStatus(p.id, 'paid');
                              flashNotice(`Marked ${p.orderNumber} as Paid.`);
                            }}
                            className="h-8 px-2.5 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold"
                          >
                            Mark Paid
                          </button>
                        )}
                        {p.status !== 'refunded' && (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdatePaymentStatus(p.id, 'refunded');
                              flashNotice(`Marked ${p.orderNumber} as Refunded.`);
                            }}
                            className="h-8 px-2.5 rounded-lg border border-line text-[11px] font-semibold text-red-500 hover:bg-red-500/10"
                          >
                            Refund
                          </button>
                        )}
                        {onDeletePayment && (
                          <button
                            type="button"
                            onClick={() => {
                              onDeletePayment(p.id);
                              flashNotice(`Deleted order ${p.orderNumber}.`);
                            }}
                            aria-label={`Delete order ${p.orderNumber}`}
                            className="h-8 w-8 rounded-lg border border-line text-red-500 hover:bg-red-500/10 inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ==================== ADS & SPONSORS TAB ==================== */}
          {tab === 'ads' && (
            <div className="space-y-5">
              {/* 1. Pending Ad Approvals Queue */}
              <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[15px] font-bold text-ink flex items-center gap-2">
                      <span>Pending Ad Approvals</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                          pendingAds.length > 0
                            ? 'bg-amber-400 text-[#161616]'
                            : 'bg-sunk border border-line text-muted'
                        }`}
                      >
                        {pendingAds.length} waiting
                      </span>
                    </h2>
                    <p className="text-[12px] text-muted mt-0.5">
                      Sponsor bookings submitted via /sponsor wait here until you approve &amp; publish them live.
                    </p>
                  </div>
                </div>

                {pendingAds.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-line p-4 text-[12.5px] text-muted">
                    No pending ad approvals right now. Any new sponsor booking from <code>/sponsor</code> appears here automatically.
                  </div>
                ) : (
                  <div className="divide-y divide-line rounded-xl border border-amber-500/35 bg-amber-500/5">
                    {pendingAds.map((ad) => {
                      const whereLabel: Record<AdSpotType, string> = {
                        sidebar: 'Right Sidebar Card (Homepage, Categories, Alternatives & Tool pages)',
                        featured: 'Feed Spotlight Banner (Homepage directly under Rank #3)',
                        floating: 'Floating 15s Corner Ad (Sticky bottom-right across Home, Alternatives, Categories, Stacks)',
                        subpage: 'Sub-Pages Inline Banner (/alternatives, /categories, /stacks & /p/:slug)',
                      };
                      return (
                        <div key={ad.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[14px] font-bold text-ink">{ad.brandName}</span>
                              <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#161616]">
                                PENDING APPROVAL
                              </span>
                              <span className="rounded bg-[#0367FC]/15 text-[#0367FC] dark:text-[#66a3ff] px-2 py-0.5 text-[10px] font-bold uppercase">
                                {ad.spot} · {ad.weekLabel}
                              </span>
                            </div>
                            <div className="text-[12px] text-ink-soft">{ad.headline}</div>
                            <div className="text-[11.5px] text-muted">
                              <strong>Where it will run:</strong> {whereLabel[ad.spot]}
                            </div>
                            <div className="text-[11px] text-faint">
                              URL: {ad.url} · Owner: {ad.ownerEmail || 'sponsor'}
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateAd?.(ad.id, { status: 'approved', startDate: getTodayDateIST() });
                                flashNotice(`Approved & published "${ad.brandName}" (${ad.spot})!`);
                              }}
                              className="h-8.5 px-3 rounded-lg bg-emerald-600 text-white text-[11.5px] font-semibold inline-flex items-center gap-1 hover:bg-emerald-700"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve &amp; Publish</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateAd?.(ad.id, { status: 'rejected' });
                                flashNotice(`Rejected ad "${ad.brandName}".`);
                              }}
                              className="h-8.5 px-3 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[11.5px] font-semibold inline-flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onRemoveAd(ad.id);
                                flashNotice(`Deleted ad "${ad.brandName}".`);
                              }}
                              className="h-8.5 px-3 rounded-lg border border-line text-[11.5px] font-semibold text-red-500 hover:bg-red-500/10"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2. Live Ad Placement Map: Which Ad is Running Where */}
              <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[15px] font-bold text-ink">
                      Live Placement Map — Which Ad is Running Where
                    </h2>
                    <p className="text-[12px] text-muted mt-0.5">
                      Real-time status of all 4 ad locations across AIRABoost ({activeApprovedAds.length} live).
                    </p>
                  </div>
                  {onLoadDemoAds && (
                    <button
                      type="button"
                      onClick={() => {
                        onLoadDemoAds();
                        flashNotice('Restored UI/UX Community & active sponsor ads!');
                      }}
                      className="h-8 px-3 rounded-lg bg-[#D2F801] text-[#161616] text-[11.5px] font-bold hover:brightness-95"
                    >
                      Load Default Ads
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {([
                    {
                      spot: 'sidebar' as AdSpotType,
                      title: '1. Right Sidebar Card (4 Slots)',
                      where: 'Pages: Homepage (/), Categories, Alternatives & every Tool page',
                      capacity: 4,
                    },
                    {
                      spot: 'featured' as AdSpotType,
                      title: '2. Feed Spotlight Banner (1 Exclusive Slot)',
                      where: 'Pages: Homepage Daily Feed directly under Rank #3',
                      capacity: 1,
                    },
                    {
                      spot: 'floating' as AdSpotType,
                      title: '3. Floating 15s Corner Ad (Bottom-Right)',
                      where: 'Pages: Sticky corner widget on Home, Alternatives, Categories & Stacks',
                      capacity: 4,
                    },
                    {
                      spot: 'subpage' as AdSpotType,
                      title: '4. Sub-Pages Inline Banner',
                      where: 'Pages: /alternatives, /categories, /stacks & /p/:slug tool pages',
                      capacity: 2,
                    },
                  ]).map((loc) => {
                    const running = activeApprovedAds.filter((a) => a.spot === loc.spot);
                    const openCount = Math.max(0, loc.capacity - running.length);
                    return (
                      <div key={loc.spot} className="rounded-xl border border-line bg-sunk/40 p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[13.5px] font-bold text-ink">{loc.title}</div>
                            <div className="text-[11px] text-muted mt-0.5">{loc.where}</div>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                              running.length > 0
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                : 'bg-surface border border-line text-muted'
                            }`}
                          >
                            {running.length}/{loc.capacity} active · {openCount} open
                          </span>
                        </div>

                        {running.length === 0 ? (
                          <div className="rounded-lg border border-dashed border-line bg-surface px-3 py-2 text-[11.5px] text-muted">
                            {loc.spot === 'floating'
                              ? 'No paid floating sponsor active — automatically rotating verified directory tools every 15s.'
                              : 'Slot is currently OPEN ("Your ad here" placeholder shown on site).'}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {running.map((ad, idx) => {
                              const prog = getAdDayProgress(ad);
                              return (
                                <div
                                  key={ad.id}
                                  className="rounded-lg border border-line bg-surface px-3 py-2 flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="rounded bg-[#0367FC] text-white px-1.5 py-0.5 text-[9.5px] font-bold">
                                        Slot {idx + 1}
                                      </span>
                                      <span className="text-[12.5px] font-bold text-ink truncate">
                                        {ad.brandName}
                                      </span>
                                      <span className="rounded bg-[#D2F801] px-1.5 py-0.5 text-[9.5px] font-bold text-[#161616] tabular-nums">
                                        {prog.shortLabel}
                                      </span>
                                    </div>
                                    <div className="text-[11px] text-muted truncate mt-0.5">{ad.url}</div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onRemoveAd(ad.id);
                                      flashNotice(`Removed "${ad.brandName}" from ${loc.title}.`);
                                    }}
                                    className="h-7 px-2.5 rounded-md border border-line text-[11px] font-semibold text-red-500 hover:bg-red-500/10 shrink-0"
                                  >
                                    Delete
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Publish Ad Form + Full Ads Ledger */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <form
                  onSubmit={handleCreateAd}
                  className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 space-y-3.5 h-fit"
                >
                  <div className="text-[15px] font-bold text-ink">Publish Sponsored Ad Directly</div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">Placement</label>
                    <select
                      value={adSpot}
                      onChange={(e) => setAdSpot(e.target.value as AdSpotType)}
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    >
                      <option value="sidebar">Right Sidebar Card (${siteSettings.sidebarAdPriceUsd} / 7 days)</option>
                      <option value="featured">Feed Spotlight Banner (${siteSettings.featuredAdPriceUsd} / 7 days)</option>
                      <option value="floating">Floating 15s Corner Ad (${siteSettings.floatingAdPriceUsd} / 1 Month)</option>
                      <option value="subpage">Sub-Pages Inline Banner (${siteSettings.subpageAdPriceUsd} / 7 days)</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    value={adBrand}
                    onChange={(e) => setAdBrand(e.target.value)}
                    placeholder="Sponsor Brand Name"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <input
                    type="text"
                    value={adHeadline}
                    onChange={(e) => setAdHeadline(e.target.value)}
                    placeholder="Short ad headline"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <input
                    type="text"
                    value={adUrl}
                    onChange={(e) => setAdUrl(e.target.value)}
                    placeholder="https://sponsor-url.com"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <input
                    type="text"
                    value={adCta}
                    onChange={(e) => setAdCta(e.target.value)}
                    placeholder="CTA text (e.g. Try free)"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <button
                    type="submit"
                    className="w-full h-10 rounded-xl bg-[#0367FC] text-white text-[13px] font-semibold hover:bg-[#0255d4]"
                  >
                    Publish Ad Slot Now
                  </button>
                </form>

                <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[15px] font-bold text-ink">
                      All Booked Ads ({bookedAds.length})
                    </div>
                    <div className="flex rounded-xl border border-line bg-sunk/60 p-0.5 text-[11px]">
                      {(['all', 'approved', 'pending', 'rejected'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setAdStatusFilter(st)}
                          className={`px-2.5 py-1 rounded-lg capitalize font-semibold ${
                            adStatusFilter === st ? 'bg-[#0367FC] text-white' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="divide-y divide-line">
                    {bookedAds
                      .filter((ad) => {
                        const st = ad.status || 'approved';
                        return adStatusFilter === 'all' ? true : st === adStatusFilter;
                      })
                      .map((ad) => {
                        const progress = getAdDayProgress(ad);
                        const st = ad.status || 'approved';
                        return (
                          <div key={ad.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[13.5px] font-bold text-ink">{ad.brandName}</span>
                                <span className="rounded bg-[#D2F801] px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-[#161616]">
                                  {ad.spot}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase ${
                                    st === 'approved'
                                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                      : st === 'pending'
                                        ? 'bg-amber-400 text-[#161616]'
                                        : 'bg-red-500/15 text-red-600 dark:text-red-300'
                                  }`}
                                >
                                  {st}
                                </span>
                                <span className="rounded bg-sunk border border-line px-1.5 py-0.5 text-[9.5px] font-bold text-ink tabular-nums">
                                  {progress.shortLabel}
                                </span>
                              </div>
                              <div className="text-[12px] text-muted truncate">{ad.headline}</div>
                              <div className="text-[11px] text-faint truncate">
                                {ad.url} {ad.ownerEmail ? `· ${ad.ownerEmail}` : ''}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {st !== 'approved' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateAd?.(ad.id, { status: 'approved', startDate: getTodayDateIST() });
                                    flashNotice(`Approved "${ad.brandName}".`);
                                  }}
                                  className="h-8 px-2.5 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold"
                                >
                                  Approve
                                </button>
                              )}
                              {st === 'approved' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateAd?.(ad.id, { status: 'rejected' });
                                    flashNotice(`Paused "${ad.brandName}".`);
                                  }}
                                  className="h-8 px-2.5 rounded-lg border border-amber-500/40 text-amber-600 dark:text-amber-300 text-[11px] font-semibold"
                                >
                                  Pause
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  onRemoveAd(ad.id);
                                  flashNotice(`Deleted ad "${ad.brandName}".`);
                                }}
                                className="h-8 px-2.5 rounded-lg border border-line text-[11.5px] font-semibold text-red-500 hover:bg-red-500/10"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    {bookedAds.length === 0 && (
                      <div className="py-6 text-center text-[12.5px] text-muted">
                        No ads active right now. Publish a new ad or click &ldquo;Load Default Ads&rdquo;.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SUBSCRIBERS TAB ==================== */}
          {tab === 'subscribers' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={subSearch}
                    onChange={(e) => setSubSearch(e.target.value)}
                    placeholder="Search subscribers by email or source…"
                    className="w-full h-10 rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink"
                  />
                </div>
                <form onSubmit={handleAddSubscriberManual} className="flex items-center gap-2">
                  <input
                    type="email"
                    value={newSubEmail}
                    onChange={(e) => setNewSubEmail(e.target.value)}
                    placeholder="Add email manually…"
                    className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                  />
                  <button
                    type="submit"
                    className="h-10 px-3.5 rounded-xl bg-[#0367FC] text-white text-[12px] font-semibold"
                  >
                    + Add
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => {
                    const csv = [
                      'email,source,status,subscribed_at',
                      ...subscribers.map((s) =>
                        [s.email, `"${s.source}"`, s.status, s.subscribedAt].join(',')
                      ),
                    ].join('\n');
                    downloadTextFile(`airaboost-subscribers-${releasedUntil}.csv`, csv, 'text/csv');
                    flashNotice('Exported subscribers CSV.');
                  }}
                  className="h-10 px-3.5 rounded-xl border border-line bg-surface text-[12px] font-semibold text-ink inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="rounded-2xl border border-line bg-surface divide-y divide-line">
                {filteredSubscribers.length === 0 ? (
                  <div className="p-8 text-center text-[13px] text-muted">
                    No newsletter subscribers yet. Visitors joining via the Right Sidebar digest box appear here.
                  </div>
                ) : (
                  filteredSubscribers.map((sub) => (
                    <div key={sub.id} className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-ink truncate">{sub.email}</div>
                        <div className="text-[11.5px] text-muted">
                          Source: {sub.source} · {sub.subscribedAt.slice(0, 10)} · {sub.status}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onRemoveSubscriber(sub.id);
                          flashNotice(`Removed ${sub.email}.`);
                        }}
                        className="h-8 px-3 rounded-lg border border-line text-[11.5px] font-semibold text-red-500 hover:bg-red-500/10 shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ==================== ANALYTICS & AUDIT LOGS TAB ==================== */}
          {tab === 'analytics' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                  <div className="text-[14px] font-bold text-ink">Top Outbound Clicks</div>
                  <div className="space-y-2">
                    {topClickedTools.map((t) => (
                      <div key={t.id} className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-ink truncate pr-2">{t.name}</span>
                        <span className="text-muted tabular-nums shrink-0">{t.visits} clicks</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                  <div className="text-[14px] font-bold text-ink">Top Upvoted Tools</div>
                  <div className="space-y-2">
                    {topVotedTools.map((t) => (
                      <div key={t.id} className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-ink truncate pr-2">{t.name}</span>
                        <span className="text-muted tabular-nums shrink-0">{t.votes} votes</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                  <div className="text-[14px] font-bold text-ink">
                    Top User Searches &amp; Link Audit
                  </div>
                  {searchLogs.length === 0 ? (
                    <div className="text-[12px] text-muted">
                      No search keywords logged yet in this session.
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {[...searchLogs]
                        .sort((a, b) => b.count - a.count)
                        .slice(0, 6)
                        .map((s) => (
                          <div key={s.query} className="flex items-center justify-between text-[12px]">
                            <span className="font-mono text-ink truncate">{s.query}</span>
                            <span className="text-muted tabular-nums">{s.count}x</span>
                          </div>
                        ))}
                    </div>
                  )}
                  <div className="pt-2 border-t border-line text-[12px]">
                    <span className="font-semibold text-ink">Malformed/Broken URLs: </span>
                    <span className={suspiciousLinks.length > 0 ? 'text-amber-500 font-bold' : 'text-emerald-500 font-bold'}>
                      {suspiciousLinks.length} found
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface overflow-hidden">
                <div className="px-4 py-3 border-b border-line bg-sunk/60 flex items-center justify-between">
                  <div className="text-[14px] font-bold text-ink">Admin &amp; System Audit Trail</div>
                  <span className="text-[11.5px] text-muted">{auditLogs.length} events recorded</span>
                </div>
                {auditLogs.length === 0 ? (
                  <div className="p-8 text-center text-[13px] text-muted">
                    No audit events logged yet.
                  </div>
                ) : (
                  <div className="divide-y divide-line max-h-[380px] overflow-y-auto">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                        <div className="min-w-0">
                          <span className="rounded bg-sunk border border-line px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-ink mr-2">
                            {log.action}
                          </span>
                          <span className="font-semibold text-ink">{log.target}</span>
                          <span className="text-muted"> — {log.details}</span>
                        </div>
                        <div className="text-[11px] text-muted shrink-0">
                          {log.actorEmail} · {log.createdAt.slice(0, 19).replace('T', ' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== SETTINGS & CLOUD DB TAB ==================== */}
          {tab === 'settings' && (
            <div className="space-y-5">
              {/* Supabase Cloud Connector */}
              <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-5 h-5 text-[#0367FC]" />
                    <div>
                      <h2 className="text-[15px] font-bold text-ink">
                        Supabase Cloud Database Connection (Real Multi-Device Storage)
                      </h2>
                      <p className="text-[12px] text-muted">
                        Connect your Supabase project to store real user signups, submissions, payments, and subscribers across all devices.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase ${
                      isCloudConnected
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                    }`}
                  >
                    {isCloudConnected ? `Connected (${cloudConfig.source})` : 'Not Connected'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Supabase Project URL (VITE_SUPABASE_URL)
                    </label>
                    <input
                      type="url"
                      value={sbUrl}
                      onChange={(e) => setSbUrl(e.target.value)}
                      placeholder="https://yourproject.supabase.co"
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Supabase Anon Public Key (VITE_SUPABASE_ANON_KEY)
                    </label>
                    <input
                      type="password"
                      value={sbAnonKey}
                      onChange={(e) => setSbAnonKey(e.target.value)}
                      placeholder="eyJhbGciOi..."
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink font-mono"
                    />
                  </div>
                </div>

                {sbStatusMsg && (
                  <div className="rounded-xl border border-line bg-sunk/60 px-3.5 py-2.5 text-[12px] text-ink">
                    {sbStatusMsg}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={sbTesting}
                    onClick={async () => {
                      saveSupabaseConfig(sbUrl, sbAnonKey);
                      setSbTesting(true);
                      const res = await testSupabaseConnection();
                      if (res.ok) {
                        await onSyncCloud();
                      }
                      setSbTesting(false);
                      setSbStatusMsg(res.message);
                    }}
                    className="h-9 px-4 rounded-xl bg-[#0367FC] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#0255d4] disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${sbTesting ? 'animate-spin' : ''}`} />
                    <span>Save &amp; Test Cloud Connection</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(SCHEMA_SQL_SNIPPET).catch(() => {});
                      setCopiedSql(true);
                      window.setTimeout(() => setCopiedSql(false), 2500);
                    }}
                    className="h-9 px-3.5 rounded-xl border border-line bg-surface text-[12px] font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-sunk"
                  >
                    <ClipboardCopy className="w-3.5 h-3.5" />
                    <span>{copiedSql ? 'Copied SQL!' : 'Copy Supabase SQL Schema'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      downloadTextFile('supabase_airaboost_schema.sql', SCHEMA_SQL_SNIPPET, 'text/sql');
                      flashNotice('Downloaded supabase_airaboost_schema.sql');
                    }}
                    className="h-9 px-3.5 rounded-xl border border-line bg-surface text-[12px] font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-sunk"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .SQL</span>
                  </button>

                  <a
                    href="https://supabase.com/dashboard/project/stgrnywgndchcvrxjxuq/sql/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-xl border border-[#0367FC]/40 bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#0367FC]/20"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Supabase SQL Editor</span>
                  </a>
                </div>
              </div>

              {/* Platform Controls */}
              <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                <div className="text-[15px] font-bold text-ink">Directory Pricing &amp; Rules</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Boost Listing Price (USD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={siteSettings.boostPriceUsd}
                      onChange={(e) =>
                        onUpdateSiteSettings({ boostPriceUsd: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Featured Spotlight Ad ($/7 days)
                    </label>
                    <input
                      type="number"
                      step="1"
                      value={siteSettings.featuredAdPriceUsd}
                      onChange={(e) =>
                        onUpdateSiteSettings({ featuredAdPriceUsd: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Right Sidebar Ad ($/7 days)
                    </label>
                    <input
                      type="number"
                      step="1"
                      value={siteSettings.sidebarAdPriceUsd}
                      onChange={(e) =>
                        onUpdateSiteSettings({ sidebarAdPriceUsd: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Floating 15s Ad ($/1 Month)
                    </label>
                    <input
                      type="number"
                      step="1"
                      value={siteSettings.floatingAdPriceUsd}
                      onChange={(e) =>
                        onUpdateSiteSettings({ floatingAdPriceUsd: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[11.5px] font-medium text-muted mb-1">
                      Sub-Pages Banner ($/7 days)
                    </label>
                    <input
                      type="number"
                      step="1"
                      value={siteSettings.subpageAdPriceUsd}
                      onChange={(e) =>
                        onUpdateSiteSettings({ subpageAdPriceUsd: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11.5px] font-medium text-muted mb-1">
                    Global Top Announcement / Maintenance Banner (leave empty to hide)
                  </label>
                  <input
                    type="text"
                    value={siteSettings.maintenanceBanner}
                    onChange={(e) => onUpdateSiteSettings({ maintenanceBanner: e.target.value })}
                    placeholder="e.g. +30 new AI tools added daily — Submit your launch free!"
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                </div>

                <label className="flex items-center justify-between rounded-xl border border-line p-3.5 cursor-pointer">
                  <div>
                    <div className="text-[13px] font-semibold text-ink">
                      Auto-Approve Public Tool Submissions
                    </div>
                    <div className="text-[11.5px] text-muted">
                      If OFF (recommended), tools wait in Approvals Queue until you click Approve.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={siteSettings.autoApproveSubmissions}
                    onChange={(e) =>
                      onUpdateSiteSettings({ autoApproveSubmissions: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#0367FC]"
                  />
                </label>

                <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[12px] text-muted">
                    Reset local overrides, deleted tool IDs, and early batch releases.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAdmin();
                      flashNotice('Local admin overrides reset cleanly.');
                    }}
                    className="h-9 px-3.5 rounded-xl border border-red-500/35 text-red-500 text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-red-500/10"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset local admin overrides</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Edit Tool Modal */}
      {editingTool && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingTool(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-5 space-y-3.5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-ink">Edit Tool</h2>
              <button
                type="button"
                onClick={() => setEditingTool(null)}
                className="text-muted hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={editingTool.name}
              onChange={(e) => setEditingTool({ ...editingTool, name: e.target.value })}
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
            />
            <input
              type="text"
              required
              value={editingTool.tagline}
              onChange={(e) => setEditingTool({ ...editingTool, tagline: e.target.value })}
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
            />
            <input
              type="text"
              required
              value={editingTool.url}
              onChange={(e) => setEditingTool({ ...editingTool, url: e.target.value })}
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={editingTool.category}
                onChange={(e) => setEditingTool({ ...editingTool, category: e.target.value })}
                className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
              >
                {Array.from(
                  new Set([
                    ...categories.filter((c) => c !== 'All'),
                    ...(editingTool.category ? [editingTool.category] : []),
                  ])
                ).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={editingTool.pricing || 'Freemium'}
                onChange={(e) =>
                  setEditingTool({
                    ...editingTool,
                    pricing: e.target.value as 'Free' | 'Freemium' | 'Paid',
                  })
                }
                className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
              >
                <option value="Freemium">Freemium</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-medium text-muted mb-1">Votes</label>
                <input
                  type="number"
                  min={0}
                  value={editingTool.votes}
                  onChange={(e) =>
                    setEditingTool({ ...editingTool, votes: Math.max(0, parseInt(e.target.value || '0', 10) || 0) })
                  }
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-muted mb-1">Outbound Visits</label>
                <input
                  type="number"
                  min={0}
                  value={editingTool.visits}
                  onChange={(e) =>
                    setEditingTool({ ...editingTool, visits: Math.max(0, parseInt(e.target.value || '0', 10) || 0) })
                  }
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingTool(null)}
                className="h-9 px-3.5 rounded-xl border border-line text-[12.5px] font-medium text-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 px-4 rounded-xl bg-[#0367FC] text-white text-[12.5px] font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
