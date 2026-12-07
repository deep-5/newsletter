import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  Megaphone,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BookedAd, LaunchProduct, RoutePath } from '../types';
import { ProductLogoTile, VerifiedBadge } from '../components/Icons';

type AdminTab = 'overview' | 'tools' | 'queue' | 'ads' | 'submissions';

interface AdminPageProps {
  products: LaunchProduct[];
  queuedDrops: LaunchProduct[];
  bookedAds: BookedAd[];
  categories: string[];
  releasedUntil: string;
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
  onAddTool,
  onUpdateTool,
  onDeleteTool,
  onReleaseNextBatch,
  onAddAd,
  onRemoveAd,
  onResetAdmin,
  onNavigate,
}) => {
  const [tab, setTab] = useState<AdminTab>('overview');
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

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3500);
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
    flashNotice(`Published "${ad.brandName}" (${adSpot === 'featured' ? 'Feed Spotlight' : 'Right Sidebar'})!`);
  };

  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      {/* Charcoal Admin Command Header */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-5 sm:p-6 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.8) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
              <ShieldCheck className="w-3 h-3" />
              ADMIN CONTROL CENTER
            </span>
            <h1 className="text-[22px] sm:text-[26px] font-bold tracking-tight leading-snug">
              AIRABoost Admin Dashboard
            </h1>
            <p className="text-[12.5px] text-white/75 max-w-xl leading-relaxed">
              Manage live AI tools, boost &amp; verify listings, release daily +30 multi-category batches, and control sponsored ad spots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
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
              className="h-9 rounded-xl bg-[#D2F801] hover:brightness-95 text-[#161616] px-3.5 text-[12px] font-bold inline-flex items-center gap-1.5 transition-all"
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Release +30 Now</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('tools');
                setShowAddForm(true);
              }}
              className="h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white px-3.5 text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tool</span>
            </button>
            <button
              type="button"
              onClick={() => downloadJsonFile('altern_tools.json', products)}
              className="h-9 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white px-3 text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </section>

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

      {/* 5 Segmented Admin Tabs */}
      <div className="rounded-xl bg-sunk p-1.5 border border-line flex items-center gap-1 overflow-x-auto no-scrollbar">
        {[
          { id: 'overview' as const, label: 'Overview' },
          { id: 'tools' as const, label: `All Tools (${products.length})` },
          { id: 'queue' as const, label: `Daily Queue (${upcomingQueue.length})` },
          { id: 'ads' as const, label: `Ads & Sponsors (${bookedAds.length})` },
          { id: 'submissions' as const, label: `Submissions (${customSubmissions.length})` },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-all shrink-0 ${
                active
                  ? 'bg-[#0367FC] text-white font-semibold shadow-2xs'
                  : 'text-muted hover:text-ink hover:bg-surface/80'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Live AI Tools', value: products.length.toLocaleString(), sub: `Active date ${releasedUntil}` },
              { label: 'Scheduled Queue', value: upcomingQueue.length.toLocaleString(), sub: `${groupedQueue.length} days (+30/day)` },
              { label: 'Featured & Ads', value: `${boostedCount} / ${bookedAds.length}`, sub: 'Boosts / Active ads' },
              { label: 'Engagement', value: `${totalVotes} / ${totalVisits}`, sub: 'Upvotes / Outbound visits' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-line bg-surface p-4 space-y-1 shadow-2xs"
              >
                <div className="text-[11px] font-medium text-muted">{kpi.label}</div>
                <div className="text-[22px] font-extrabold text-ink tabular-nums leading-tight">
                  {kpi.value}
                </div>
                <div className="text-[11px] text-faint">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Top Categories Chart */}
            <div className="md:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[14px] font-bold text-ink">
                  <BarChart3 className="w-4 h-4 text-[#0367FC]" />
                  <span>Top live categories</span>
                </div>
                <span className="text-[11px] text-muted">{products.length} tools indexed</span>
              </div>
              <div className="space-y-2.5">
                {topCategories.map(([cat, count]) => {
                  const pct = Math.max(8, Math.round((count / Math.max(topCategories[0]?.[1] || 1, 1)) * 100));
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

            {/* Quick System Info & Storage Note */}
            <div className="md:col-span-5 rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/25" />
                  <h2 className="text-[14px] font-bold text-ink">Sync &amp; Storage Mode</h2>
                </div>
                <p className="text-[12.5px] text-muted leading-relaxed">
                  Admin edits, custom launches, and ad bookings save immediately in your browser (<span className="font-mono text-ink">localStorage</span>). Use <strong className="text-ink">Export JSON</strong> anytime to save snapshots, or connect Supabase / Firebase when ready for multi-user cloud persistence.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="w-full h-9 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Preview Live Directory</span>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  onChange={(e) => setNewPricing(e.target.value as 'Free' | 'Freemium' | 'Paid')}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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

          {/* Filter Bar */}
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
              onChange={(e) => setToolFilter(e.target.value as 'all' | 'boosted' | 'verified')}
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
                      flashNotice(`${tool.name}: Boost ${!tool.boosted ? 'enabled' : 'disabled'}`);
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
                      flashNotice(`${tool.name}: Verified ${!tool.verified ? 'ON' : 'OFF'}`);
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

          <div className="space-y-2.5">
            {groupedQueue.slice(0, 14).map(([dateStr, items]) => {
              const uniqueCats = Array.from(new Set(items.map((i) => i.category)));
              return (
                <div
                  key={dateStr}
                  className="rounded-xl border border-line bg-surface p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#ebf3ff] dark:bg-[#0c1e3a] px-2.5 py-1 text-[12px] font-bold text-[#0367FC] dark:text-[#66a3ff] tabular-nums">
                        {dateStr}
                      </span>
                      <span className="text-[12.5px] font-semibold text-ink">
                        +{items.length} tools · {uniqueCats.length} categories
                      </span>
                    </div>
                    <span className="text-[11px] text-muted">Auto-unlocks 12:00 AM IST</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.slice(0, 8).map((t) => (
                      <span
                        key={t.id}
                        className="rounded-md bg-sunk border border-line px-2 py-0.5 text-[11px] text-ink-soft"
                      >
                        {t.name} <span className="text-faint">({t.category})</span>
                      </span>
                    ))}
                    {items.length > 8 && (
                      <span className="text-[11px] text-muted px-1 py-0.5">
                        +{items.length - 8} more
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              <div className="text-[14px] font-semibold text-ink">No custom submissions yet</div>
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
    </div>
  );
};
