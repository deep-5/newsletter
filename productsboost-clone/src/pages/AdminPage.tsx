import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  Moon,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { BookedAd, LaunchProduct, RoutePath, ThemeMode } from '../types';
import { AiraBoostLogo, ProductLogoTile, VerifiedBadge } from '../components/Icons';

type AdminTab = 'overview' | 'tools' | 'queue' | 'ads' | 'submissions';

const OWNER_ADMIN_EMAIL = 'deepkumarnandvana8134@gmail.com';
const ADMIN_HASH_KEY = 'pb_admin_pass_hash_v1';
const ADMIN_SESSION_KEY = 'pb_admin_unlocked_v1';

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
  categories: string[];
  releasedUntil: string;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  onAddTool: (tool: LaunchProduct) => void;
  onUpdateTool: (id: string, patch: Partial<LaunchProduct>) => void;
  onDeleteTool: (id: string) => void;
  onReleaseNextBatch: () => { date: string; count: number } | null;
  onAddAd: (ad: BookedAd) => void;
  onRemoveAd: (id: string) => void;
  onResetAdmin: () => void;
  onNavigate: (route: RoutePath) => void;
}

function downloadJsonFile(filename: string, data: unknown) {
  try {
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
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
  categories,
  releasedUntil,
  theme,
  onChangeTheme,
  onAddTool,
  onUpdateTool,
  onDeleteTool,
  onReleaseNextBatch,
  onAddAd,
  onRemoveAd,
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

  // Admin Console UI State
  const [tab, setTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Tools Manager State
  const [toolQuery, setToolQuery] = useState('');
  const [toolCat, setToolCat] = useState('All');
  const [toolFilter, setToolFilter] = useState<'all' | 'boosted' | 'verified'>('all');
  const [visibleTools, setVisibleTools] = useState(25);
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

  // Add Ad Form State
  const [adSpot, setAdSpot] = useState<'sidebar' | 'featured'>('sidebar');
  const [adBrand, setAdBrand] = useState('');
  const [adHeadline, setAdHeadline] = useState('');
  const [adUrl, setAdUrl] = useState('');
  const [adCta, setAdCta] = useState('Try now');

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
    () => products.filter((p) => p.id.startsWith('custom-') || p.id.startsWith('admin-')),
    [products]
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
      weekLabel: '7-Day Active Slot',
    };
    onAddAd(ad);
    setAdBrand('');
    setAdHeadline('');
    setAdUrl('');
    flashNotice(
      `Published "${ad.brandName}" (${adSpot === 'featured' ? 'Feed Spotlight' : 'Right Sidebar'})!`
    );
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
  const navItems: {
    id: AdminTab;
    label: string;
    badge?: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'tools', label: 'Tools Catalog', badge: `${products.length}`, icon: FolderKanban },
    { id: 'queue', label: 'Daily +30 Queue', badge: `${upcomingQueue.length}`, icon: CalendarClock },
    { id: 'ads', label: 'Ads & Sponsors', badge: `${bookedAds.length}`, icon: Megaphone },
    { id: 'submissions', label: 'Submissions', badge: `${customSubmissions.length}`, icon: Inbox },
  ];

  const renderSidebarBody = () => (
    <div className="flex flex-col justify-between h-full p-4">
      <div className="space-y-6">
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

        <nav className="space-y-1" aria-label="Admin navigation">
          {navItems.map((item) => {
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
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] transition-colors ${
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
                    className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums ${
                      active
                        ? 'bg-[#D2F801] text-[#161616]'
                        : 'bg-white/10 text-white/75'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-white/10">
        <div className="px-2 pb-1">
          <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">
            Verified Owner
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

  const activeTitle = navItems.find((n) => n.id === tab)?.label || 'Overview';

  return (
    <div className="app-bg min-h-dvh w-full flex overflow-x-clip">
      {/* Desktop Dedicated Charcoal Admin Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#161616] text-white border-r border-[#2a2a30] sticky top-0 h-dvh">
        {renderSidebarBody()}
      </aside>

      {/* Mobile Admin Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[100] flex bg-black/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-68 max-w-[82vw] h-full bg-[#161616] text-white border-r border-[#2a2a30]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarBody()}
          </div>
        </div>
      )}

      {/* Right Full-Width Admin Main Console */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Admin Top Action Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-line bg-surface/95 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden w-8 h-8 rounded-lg border border-line bg-surface flex items-center justify-center text-ink"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[16px] sm:text-[18px] font-bold text-ink truncate">
                  {activeTitle}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2 py-0.5 text-[10px] font-semibold text-[#0367FC] dark:text-[#66a3ff]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0367FC]" />
                  Owner Authenticated
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const res = onReleaseNextBatch();
                if (res) {
                  flashNotice(`Released +${res.count} diverse tools from ${res.date}!`);
                } else {
                  flashNotice('All scheduled daily batches are already live.');
                }
              }}
              className="h-9 rounded-xl bg-[#D2F801] hover:brightness-95 text-[#161616] px-3 text-[12px] font-bold inline-flex items-center gap-1.5 transition-all"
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
              className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-3 text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tool</span>
            </button>
            <button
              type="button"
              onClick={() => downloadJsonFile('altern_tools.json', products)}
              className="hidden md:inline-flex h-9 rounded-xl border border-line bg-surface hover:bg-sunk text-ink px-3 text-[12px] font-medium items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-5">
          {notice && (
            <div
              role="status"
              className="rounded-xl border border-[#0367FC]/40 bg-[#ebf3ff] dark:bg-[#0c1e3a] px-4 py-2.5 text-[12.5px] font-medium text-[#0367FC] dark:text-[#66a3ff] flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {notice}
              </span>
              <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notice">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  {
                    label: 'Live AI Tools',
                    value: products.length.toLocaleString(),
                    sub: `Active date ${releasedUntil}`,
                  },
                  {
                    label: 'Scheduled Queue',
                    value: upcomingQueue.length.toLocaleString(),
                    sub: `${groupedQueue.length} days (+30/day)`,
                  },
                  {
                    label: 'Featured & Ads',
                    value: `${boostedCount} / ${bookedAds.length}`,
                    sub: 'Boosts / Active ads',
                  },
                  {
                    label: 'Engagement',
                    value: `${totalVotes} / ${totalVisits}`,
                    sub: 'Upvotes / Outbound visits',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-1 shadow-2xs"
                  >
                    <div className="text-[11.5px] font-medium text-muted">{kpi.label}</div>
                    <div className="text-[24px] font-extrabold text-ink tabular-nums leading-tight">
                      {kpi.value}
                    </div>
                    <div className="text-[11px] text-faint">{kpi.sub}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[14.5px] font-bold text-ink">
                      <BarChart3 className="w-4 h-4 text-[#0367FC]" />
                      <span>Top live categories</span>
                    </div>
                    <span className="text-[11.5px] text-muted">{products.length} tools indexed</span>
                  </div>
                  <div className="space-y-2.5">
                    {topCategories.map(([cat, count]) => {
                      const pct = Math.max(
                        8,
                        Math.round((count / Math.max(topCategories[0]?.[1] || 1, 1)) * 100)
                      );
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

                <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/25" />
                      <h2 className="text-[14.5px] font-bold text-ink">
                        Isolated Owner Console
                      </h2>
                    </div>
                    <p className="text-[12.5px] text-muted leading-relaxed">
                      This Admin Console runs separately from the public website and is locked to <span className="font-mono text-ink">{OWNER_ADMIN_EMAIL}</span>. Changes persist locally via <span className="font-mono text-ink">localStorage</span> + <strong className="text-ink">Export JSON</strong> until Supabase/Firebase is connected.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-line">
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="w-full h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Open Public Directory</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetAdmin();
                        flashNotice('Reset local admin overrides back to default repo snapshot.');
                      }}
                      className="w-full h-9 rounded-xl border border-line bg-surface hover:bg-sunk text-muted hover:text-ink text-[12px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset local admin overrides</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ALL TOOLS MANAGER */}
          {tab === 'tools' && (
            <div className="space-y-4">
              {showAddForm && (
                <form
                  onSubmit={handleCreateTool}
                  className="rounded-2xl border-2 border-[#0367FC] bg-surface p-5 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-bold text-ink">Add New AI Tool</h2>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="p-1 rounded-lg text-muted hover:text-ink hover:bg-sunk"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Tool name (e.g. Cursor)"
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
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    >
                      {categories
                        .filter((c) => c !== 'All')
                        .map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                    </select>
                    <select
                      value={newPricing}
                      onChange={(e) =>
                        setNewPricing(e.target.value as 'Free' | 'Freemium' | 'Paid')
                      }
                      className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                    >
                      <option value="Freemium">Freemium</option>
                      <option value="Free">Free</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={newTagline}
                    onChange={(e) => setNewTagline(e.target.value)}
                    placeholder="One-line tagline describing what the tool does..."
                    className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-[#0367FC]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-[12.5px] text-ink-soft">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newBoosted}
                          onChange={(e) => setNewBoosted(e.target.checked)}
                          className="accent-[#0367FC]"
                        />
                        Featured Boost
                      </label>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newVerified}
                          onChange={(e) => setNewVerified(e.target.checked)}
                          className="accent-[#0367FC]"
                        />
                        Blue Verified
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 text-[12.5px] font-semibold"
                    >
                      Publish Tool
                    </button>
                  </div>
                </form>
              )}

              {editingTool && (
                <form
                  onSubmit={handleSaveEdit}
                  className="rounded-2xl border border-[#0367FC] bg-[#ebf3ff]/40 dark:bg-[#0c1e3a]/60 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-[14px] font-bold text-ink">
                      Editing: {editingTool.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingTool(null)}
                      className="text-muted hover:text-ink"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <input
                      type="text"
                      value={editingTool.name}
                      onChange={(e) =>
                        setEditingTool({ ...editingTool, name: e.target.value })
                      }
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                    <input
                      type="text"
                      value={editingTool.url}
                      onChange={(e) =>
                        setEditingTool({ ...editingTool, url: e.target.value })
                      }
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                    <input
                      type="text"
                      value={editingTool.category}
                      onChange={(e) =>
                        setEditingTool({ ...editingTool, category: e.target.value })
                      }
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    />
                    <select
                      value={editingTool.pricing || 'Freemium'}
                      onChange={(e) =>
                        setEditingTool({
                          ...editingTool,
                          pricing: e.target.value as 'Free' | 'Freemium' | 'Paid',
                        })
                      }
                      className="h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                    >
                      <option value="Freemium">Freemium</option>
                      <option value="Free">Free</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={editingTool.tagline}
                    onChange={(e) =>
                      setEditingTool({ ...editingTool, tagline: e.target.value })
                    }
                    className="w-full h-9 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingTool(null)}
                      className="h-8 rounded-lg border border-line bg-surface px-3 text-[12px] text-ink"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-8 rounded-lg bg-[#0367FC] text-white px-3.5 text-[12px] font-semibold"
                    >
                      Save changes
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={toolQuery}
                    onChange={(e) => {
                      setToolQuery(e.target.value);
                      setVisibleTools(25);
                    }}
                    placeholder="Search tools by name, domain, category..."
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
                <select
                  value={toolFilter}
                  onChange={(e) =>
                    setToolFilter(e.target.value as 'all' | 'boosted' | 'verified')
                  }
                  className="h-10 rounded-xl border border-line bg-surface px-3 text-[12.5px] text-ink"
                >
                  <option value="all">All statuses</option>
                  <option value="boosted">Boosted only</option>
                  <option value="verified">Verified only</option>
                </select>
              </div>

              <div className="text-[12px] text-muted">
                Showing {Math.min(visibleTools, filteredTools.length)} of {filteredTools.length} tools
              </div>

              <div className="space-y-2">
                {filteredTools.slice(0, visibleTools).map((tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl border border-line bg-surface p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ProductLogoTile
                        name={tool.name}
                        bg={tool.logoBg}
                        fg={tool.logoFg}
                        icon={tool.logoIcon}
                        domain={tool.domain}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/p/${tool.slug}`)}
                            className="text-[13.5px] font-semibold text-ink hover:underline truncate"
                          >
                            {tool.name}
                          </button>
                          {tool.verified && <VerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                          {tool.boosted && (
                            <span className="rounded bg-[#ebf3ff] dark:bg-[#0c1e3a] px-1.5 py-0.5 text-[10px] font-semibold text-[#0367FC] dark:text-[#66a3ff]">
                              Boosted
                            </span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-muted truncate">
                          {tool.category} · {tool.domain} · {tool.launchedAt} · ^ {tool.votes}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTool(tool.id, { boosted: !tool.boosted });
                          flashNotice(
                            `${tool.name}: Boost ${!tool.boosted ? 'enabled' : 'disabled'}`
                          );
                        }}
                        className={`h-8 rounded-lg px-2.5 text-[11px] font-semibold border transition-colors ${
                          tool.boosted
                            ? 'bg-[#0367FC] text-white border-[#0367FC]'
                            : 'bg-surface border-line text-ink-soft hover:bg-sunk'
                        }`}
                      >
                        <Sparkles className="w-3 h-3 inline mr-1" />
                        {tool.boosted ? 'Boosted' : 'Boost'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTool(tool.id, { verified: !tool.verified });
                          flashNotice(
                            `${tool.name}: Verified ${!tool.verified ? 'ON' : 'OFF'}`
                          );
                        }}
                        className={`h-8 rounded-lg px-2.5 text-[11px] font-semibold border transition-colors ${
                          tool.verified
                            ? 'bg-[#D2F801] text-[#161616] border-[#D2F801]'
                            : 'bg-surface border-line text-ink-soft hover:bg-sunk'
                        }`}
                      >
                        Verify
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingTool(tool)}
                        aria-label={`Edit ${tool.name}`}
                        className="h-8 w-8 rounded-lg border border-line bg-surface hover:bg-sunk inline-flex items-center justify-center text-ink-soft"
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
                        className="h-8 w-8 rounded-lg border border-line bg-surface hover:bg-red-500/10 hover:text-red-500 inline-flex items-center justify-center text-muted transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTools.length > visibleTools && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleTools((c) => c + 25)}
                    className="rounded-full border border-line bg-surface hover:bg-sunk px-4 py-2 text-[12px] font-semibold text-ink"
                  >
                    Load more ({filteredTools.length - visibleTools} remaining)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DAILY AUTO-QUEUE */}
          {tab === 'queue' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-[14.5px] font-bold text-ink">
                    Upcoming Daily +30 Auto-Drops
                  </h2>
                  <p className="text-[12px] text-muted mt-0.5">
                    {upcomingQueue.length.toLocaleString()} tools queued across {groupedQueue.length} upcoming days (auto-released at 12:00 AM IST daily).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const res = onReleaseNextBatch();
                      if (res) flashNotice(`Released +${res.count} tools from ${res.date}!`);
                    }}
                    className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 text-[12px] font-semibold"
                  >
                    Release next +30 batch early
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadJsonFile('daily_drops.json', queuedDrops)}
                    className="h-9 rounded-xl border border-line bg-surface hover:bg-sunk px-3 text-[12px] font-medium text-ink"
                  >
                    Export Queue JSON
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {groupedQueue.slice(0, 14).map(([dateStr, items]) => {
                  const uniqueCats = Array.from(new Set(items.map((i) => i.category)));
                  return (
                    <div
                      key={dateStr}
                      className="rounded-xl border border-line bg-surface p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2.5 py-1 text-[12px] font-bold text-[#0367FC] dark:text-[#66a3ff] tabular-nums">
                            {dateStr}
                          </span>
                          <span className="text-[12.5px] font-semibold text-ink">
                            +{items.length} tools · {uniqueCats.length} cats
                          </span>
                        </div>
                        <span className="text-[11px] text-muted">12:00 AM IST</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {items.slice(0, 6).map((t) => (
                          <span
                            key={t.id}
                            className="rounded-md bg-sunk border border-line px-2 py-0.5 text-[11px] text-ink-soft"
                          >
                            {t.name} <span className="text-faint">({t.category})</span>
                          </span>
                        ))}
                        {items.length > 6 && (
                          <span className="text-[11px] text-muted px-1 py-0.5">
                            +{items.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: ADS & SPONSORS */}
          {tab === 'ads' && (
            <div className="space-y-5">
              <form
                onSubmit={handleCreateAd}
                className="rounded-2xl border border-line bg-surface p-5 space-y-3.5"
              >
                <div className="flex items-center gap-2 text-[14px] font-bold text-ink">
                  <Megaphone className="w-4 h-4 text-[#0367FC]" />
                  <span>Publish New Ad Placement</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <select
                    value={adSpot}
                    onChange={(e) => setAdSpot(e.target.value as 'sidebar' | 'featured')}
                    className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  >
                    <option value="sidebar">Right Sidebar Ad ($9 / 7 days)</option>
                    <option value="featured">Feed Spotlight Banner ($29 / 7 days)</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={adBrand}
                    onChange={(e) => setAdBrand(e.target.value)}
                    placeholder="Brand name"
                    className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <input
                    type="text"
                    value={adUrl}
                    onChange={(e) => setAdUrl(e.target.value)}
                    placeholder="https://sponsor-url.com"
                    className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                  <input
                    type="text"
                    value={adCta}
                    onChange={(e) => setAdCta(e.target.value)}
                    placeholder="CTA label (Try now)"
                    className="h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                  />
                </div>
                <input
                  type="text"
                  value={adHeadline}
                  onChange={(e) => setAdHeadline(e.target.value)}
                  placeholder="Short ad headline..."
                  className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
                />
                <button
                  type="submit"
                  className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-4 text-[12.5px] font-semibold"
                >
                  Add Sponsored Card
                </button>
              </form>

              <div className="space-y-2.5">
                <h3 className="text-[13.5px] font-bold text-ink">
                  Active Sponsored Placements ({bookedAds.length})
                </h3>
                {bookedAds.map((ad) => (
                  <div
                    key={ad.id}
                    className="rounded-xl border border-line bg-surface p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[13.5px] text-ink truncate">
                          {ad.brandName}
                        </span>
                        <span className="rounded-full bg-[#D2F801] px-2 py-0.5 text-[10px] font-bold text-[#161616]">
                          {ad.spot === 'featured' ? 'Feed Spotlight' : 'Sidebar'}
                        </span>
                      </div>
                      <p className="text-[12px] text-muted truncate mt-0.5">{ad.headline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveAd(ad.id);
                        flashNotice(`Removed ad "${ad.brandName}".`);
                      }}
                      aria-label={`Remove ad ${ad.brandName}`}
                      className="h-8 px-2.5 rounded-lg border border-line hover:bg-red-500/10 hover:text-red-500 text-[11.5px] text-muted inline-flex items-center gap-1 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: USER SUBMISSIONS */}
          {tab === 'submissions' && (
            <div className="space-y-3">
              <div className="text-[13px] text-muted">
                Custom tools added via <span className="font-mono text-ink">/submit</span> or Admin ({customSubmissions.length}).
              </div>
              {customSubmissions.length === 0 ? (
                <div className="rounded-2xl border border-line bg-surface p-8 text-center space-y-2">
                  <div className="text-[14px] font-semibold text-ink">
                    No custom submissions yet
                  </div>
                  <p className="text-[12.5px] text-muted">
                    Tools submitted via Submit Tool or Admin Add Tool will appear here for quick approval &amp; Boost toggling.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setTab('tools');
                      setShowAddForm(true);
                    }}
                    className="rounded-xl bg-[#0367FC] text-white px-4 py-2 text-[12px] font-semibold"
                  >
                    + Add tool now
                  </button>
                </div>
              ) : (
                customSubmissions.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-line bg-surface p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-ink truncate">{item.name}</div>
                      <div className="text-[12px] text-muted truncate">
                        {item.category} · {item.domain} · {item.tagline}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTool(item.id, { boosted: !item.boosted, verified: true });
                          flashNotice(`Updated "${item.name}" status!`);
                        }}
                        className="h-8 rounded-lg bg-[#0367FC] text-white px-3 text-[11.5px] font-semibold"
                      >
                        {item.boosted ? 'Unboost' : 'Approve & Boost'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteTool(item.id);
                          flashNotice(`Deleted "${item.name}".`);
                        }}
                        className="h-8 rounded-lg border border-line px-2.5 text-[11.5px] text-muted hover:text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
