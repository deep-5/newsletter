import React, { useEffect, useState } from 'react';
import {
  CirclePlus,
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
  Bookmark,
  Trash2,
} from 'lucide-react';
import { LaunchProduct, RoutePath } from '../types';
import { PRODUCT_CATEGORIES } from '../data/mockData';
import { ProductLogoTile } from '../components/Icons';

/* ========================= SUBMIT LAUNCH (/submit) ========================= */
export const SubmitPage: React.FC<{
  onNavigate: (r: RoutePath) => void;
  userEmail: string | null;
  onAddLaunch: (product: LaunchProduct) => void;
  initialUrl?: string;
  autoApprove?: boolean;
  boostPriceUsd?: number;
}> = ({
  onNavigate,
  userEmail,
  onAddLaunch,
  initialUrl = '',
  autoApprove = false,
  boostPriceUsd = 4.99,
}) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState(initialUrl);
  useEffect(() => {
    if (initialUrl) setUrl(initialUrl);
  }, [initialUrl]);
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState(
    () => PRODUCT_CATEGORIES.find((c) => c !== 'All') || 'Code Assistant'
  );
  const [pricing, setPricing] = useState<'Free' | 'Freemium' | 'Paid'>('Freemium');
  const [submitEmail, setSubmitEmail] = useState(userEmail || '');
  const [boosted, setBoosted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim() || !tagline.trim()) return;
    let domain = url.replace(/^https?:\/\//, '').split('/')[0];
    if (!domain) domain = `${name.toLowerCase().replace(/\s+/g, '')}.com`;
    const contactEmail = submitEmail.trim().toLowerCase() || userEmail || '';
    const todayIst = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const newProduct: LaunchProduct = {
      id: `custom-${Date.now()}`,
      slug: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      tagline: tagline.trim(),
      description: tagline.trim(),
      category,
      pricing,
      domain,
      url: url.startsWith('http') ? url : `https://${url}`,
      visits: 1,
      votes: 1,
      makerName: contactEmail ? contactEmail.split('@')[0] : 'Indie Maker',
      makerInitial: (contactEmail || name).charAt(0).toUpperCase(),
      makerColor: '#09090b',
      boosted,
      verified: boosted,
      week: 49,
      year: new Date().getUTCFullYear(),
      logoBg: '#18181b',
      logoFg: '#ffffff',
      logoIcon: name.charAt(0).toUpperCase(),
      launchedAt: todayIst,
      moderationStatus: autoApprove ? 'approved' : 'pending',
      submittedByEmail: contactEmail || undefined,
    };
    onAddLaunch(newProduct);
    setDone(true);
  };

  return (
    <div className="px-4 sm:px-6 py-7 space-y-7 max-w-3xl mx-auto">
      <div>
        <h1 className="text-[24px] font-bold tracking-tight text-ink">Submit your product</h1>
        <p className="text-[13px] text-muted mt-1">
          Add your AI tool to our daily directory in under a minute. Free forever or Boost for $4.99.
        </p>
      </div>

      {/* 3-Step Onboarding Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { step: '1', title: 'Add product details', desc: 'Name, URL, tagline & category.' },
          { step: '2', title: 'Pick Free or Boost', desc: 'Daily listing or $4.99 priority spot.' },
          { step: '3', title: 'Go live in daily feed', desc: 'Get discovered by founders & builders.' },
        ].map((s) => (
          <div key={s.step} className="rounded-xl border border-line bg-surface p-3.5">
            <span className="w-5 h-5 rounded-full bg-[#0367FC] text-white text-[10.5px] font-bold inline-flex items-center justify-center">
              {s.step}
            </span>
            <div className="text-[13px] font-semibold text-ink mt-2">{s.title}</div>
            <div className="text-[11.5px] text-muted mt-0.5">{s.desc}</div>
          </div>
        ))}
      </div>

      {done ? (
        <div className="rounded-2xl border border-line bg-surface p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#0367FC] mx-auto" />
          <h2 className="text-[18px] font-bold text-ink">
            {autoApprove ? 'Your product is live on AIRABoost!' : 'Submitted for Admin Review!'}
          </h2>
          <p className="text-[13px] text-muted">
            {autoApprove ? (
              <>
                We added <strong>{name}</strong> to our daily AI directory.
              </>
            ) : (
              <>
                <strong>{name}</strong> has been placed in our moderation queue and will go live as soon as an admin approves it.
              </>
            )}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="rounded-lg bg-[#0367FC] text-white px-4 py-2 text-[12.5px] font-semibold"
            >
              View on Daily Directory
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard')}
              className="rounded-lg border border-line px-4 py-2 text-[12.5px] font-medium text-ink"
            >
              Open My launches
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-surface p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12px] font-medium text-ink-soft mb-1">Product name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Anyword"
                className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink-soft mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
              >
                {PRODUCT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-ink-soft mb-1">Website URL</label>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yourproduct.com"
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-ink-soft mb-1">One-line tagline</label>
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="What does your product do in one clear sentence?"
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12px] font-medium text-ink-soft mb-1">Pricing model</label>
              <select
                value={pricing}
                onChange={(e) => setPricing(e.target.value as 'Free' | 'Freemium' | 'Paid')}
                className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
              >
                <option value="Freemium">Freemium</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink-soft mb-1">Maker contact email</label>
              <input
                type="email"
                value={submitEmail}
                onChange={(e) => setSubmitEmail(e.target.value)}
                placeholder="you@yourdomain.com"
                className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink focus:outline-none focus:border-ink"
              />
            </div>
          </div>

          <label className="flex items-center justify-between rounded-xl border border-[#0367FC]/35 bg-[#ebf3ff]/65 dark:bg-[#0c1e3a]/70 p-3.5 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#0367FC] dark:text-[#66a3ff]" />
              <div>
                <div className="text-[13px] font-semibold text-ink">
                  Boost this launch · ${boostPriceUsd} <span className="text-muted font-normal">one-time</span>
                </div>
                <div className="text-[11.5px] text-muted">
                  Blue verified badge, priority daily placement &amp; permanent dofollow link
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={boosted}
              onChange={(e) => setBoosted(e.target.checked)}
              className="w-4 h-4 accent-[#0367FC]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="h-10 rounded-full bg-ink text-paper px-5 text-[13px] font-semibold inline-flex items-center gap-1.5"
            >
              <CirclePlus className="w-4 h-4" />
              <span>{boosted ? `Submit & Boost · $${boostPriceUsd}` : 'Submit launch'}</span>
            </button>
            {!userEmail && (
              <button
                type="button"
                onClick={() => onNavigate('/login')}
                className="h-10 rounded-full border border-line px-4 text-[12.5px] font-medium text-ink hover:bg-sunk"
              >
                Sign in to submit
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="text-[12.5px] text-muted hover:text-ink ml-auto"
            >
              See pricing →
            </button>
          </div>
        </form>
      )}

      {/* 3 FAQ Accordions */}
      <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
        {[
          {
            q: 'Do I need an account before submitting?',
            a: 'You can submit immediately or add your maker email in workspace to keep everything organized in your browser.',
          },
          {
            q: 'How quickly does my submission appear?',
            a: 'Boosted launches appear instantly with priority placement. Free launches enter our daily review queue and go live in the upcoming daily batch.',
          },
          {
            q: 'What kind of products are allowed?',
            a: 'SaaS web apps, AI tools, Chrome extensions, Mac/Windows desktop apps, developer libraries, and open-source tools.',
          },
        ].map((faq, i) => (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full px-4 py-3 flex items-center justify-between text-left text-[13px] font-semibold text-ink"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-4 h-4 text-muted ${openFaq === i ? 'rotate-180' : ''}`} />
            </button>
            {openFaq === i && (
              <div className="px-4 pb-3 text-[12.5px] text-muted">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ========================= MY LAUNCHES (/dashboard) ========================= */
export const DashboardPage: React.FC<{
  products: LaunchProduct[];
  savedIds?: string[];
  onToggleSave?: (id: string) => void;
  userEmail: string | null;
  onNavigate: (r: RoutePath) => void;
}> = ({ products, savedIds = [], onToggleSave, userEmail, onNavigate }) => {
  const userLaunches = products.filter((p) => p.id.startsWith('custom-'));
  const savedTools = products.filter((p) => savedIds.includes(p.id));

  return (
    <div className="px-4 sm:px-6 py-7 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-muted" />
            <span>My launches &amp; saved</span>
          </h1>
          <p className="text-[13px] text-muted mt-0.5">
            {userEmail ? `Signed in as ${userEmail}` : 'Manage your submitted products and bookmarked AI tools.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/submit')}
          className="rounded-lg bg-ink text-paper px-3.5 py-2 text-[12.5px] font-semibold shrink-0"
        >
          + Submit launch
        </button>
      </div>

      {!userEmail && (
        <div className="rounded-2xl dot-border bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[14px] font-semibold text-ink">Save your maker profile</div>
            <p className="text-[12px] text-muted mt-0.5">
              Add your email to personalize submitted launches in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/login')}
            className="rounded-lg bg-ink text-paper px-4 py-2 text-[12.5px] font-semibold shrink-0"
          >
            Set maker email
          </button>
        </div>
      )}

      <div className="space-y-3">
        <div className="text-[12px] font-semibold text-muted uppercase tracking-wider">
          Submitted launches ({userLaunches.length})
        </div>
        {userLaunches.length === 0 ? (
          <div className="rounded-2xl dot-border bg-surface p-6 text-center text-[13px] text-muted">
            No launches submitted yet. Click <strong className="text-ink">+ Submit launch</strong> to add your first tool.
          </div>
        ) : (
          userLaunches.map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate(`/p/${item.slug}`)}
              className="row-card p-4 flex items-center justify-between gap-4 cursor-pointer"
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
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-[14px] font-semibold text-ink truncate">{item.name}</div>
                    {item.moderationStatus === 'pending' && (
                      <span className="rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 px-2 py-0.5 text-[10px] font-semibold">
                        Pending review
                      </span>
                    )}
                    {item.moderationStatus === 'rejected' && (
                      <span className="rounded-full bg-red-500/15 text-red-600 dark:text-red-300 px-2 py-0.5 text-[10px] font-semibold">
                        Rejected
                      </span>
                    )}
                    {(!item.moderationStatus || item.moderationStatus === 'approved') && (
                      <span className="rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold">
                        Live
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] text-muted">
                    Added {item.launchedAt || 'Today'} · {item.votes} upvotes · {item.visits} visits
                    {item.rejectionReason ? ` · Note: ${item.rejectionReason}` : ''}
                  </div>
                </div>
              </div>
              <span className="rounded-lg border border-line px-3 py-1 text-[11.5px] font-medium text-ink shrink-0">
                View →
              </span>
            </div>
          ))
        )}
      </div>

      {/* Saved / Bookmarked Tools */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-muted uppercase tracking-wider">
          <Bookmark className="w-3.5 h-3.5" />
          <span>Saved tools ({savedTools.length})</span>
        </div>
        {savedTools.length === 0 ? (
          <div className="rounded-2xl dot-border bg-surface p-6 text-center text-[13px] text-muted">
            No bookmarked tools yet. Click the bookmark icon on any AI tool to save it here.
          </div>
        ) : (
          <div className="space-y-2.5">
            {savedTools.map((item) => (
              <div
                key={item.id}
                className="row-card p-3.5 flex items-center justify-between gap-3"
              >
                <div
                  onClick={() => onNavigate(`/p/${item.slug}`)}
                  className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer"
                >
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
                  <button
                    type="button"
                    onClick={() => onNavigate(`/p/${item.slug}`)}
                    className="rounded-lg border border-line px-2.5 py-1 text-[11.5px] font-medium text-ink hover:bg-sunk"
                  >
                    Open
                  </button>
                  {onToggleSave && (
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={`Remove ${item.name} from saved`}
                      className="p-1.5 rounded-lg border border-line text-muted hover:text-ink hover:bg-sunk"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ========================= LOGIN & SIGNUP (/login) ========================= */
export const LoginPage: React.FC<{
  userEmail?: string | null;
  onAuthSubmit: (params: {
    mode: 'signup' | 'login';
    name: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  onSignOut?: () => void;
  onNavigate: (r: RoutePath) => void;
}> = ({ userEmail, onAuthSubmit, onSignOut, onNavigate }) => {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (userEmail) {
    return (
      <div className="px-4 py-14 flex items-center justify-center">
        <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6 space-y-4 shadow-sm text-center">
          <div className="w-11 h-11 rounded-xl bg-[#0367FC] text-white text-[16px] font-bold mx-auto flex items-center justify-center">
            {userEmail.trim().charAt(0).toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-[19px] font-bold text-ink">Already signed in</h1>
            <p className="text-[12.5px] text-muted truncate">{userEmail}</p>
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/dashboard')}
              className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[13px] font-semibold transition-colors"
            >
              Open My launches
            </button>
            {onSignOut && (
              <button
                type="button"
                onClick={onSignOut}
                className="w-full h-10 rounded-xl border border-line bg-surface hover:bg-sunk text-ink text-[12.5px] font-medium transition-colors"
              >
                Sign out
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const res = await onAuthSubmit({
      mode,
      name: name.trim(),
      email: trimmedEmail,
      password,
    });
    setLoading(false);
    if (!res.ok) {
      setErrorMsg(res.message || 'Authentication failed.');
      return;
    }
    if (res.message) {
      setInfoMsg(res.message);
      return;
    }
    onNavigate('/dashboard');
  };

  return (
    <div className="px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6 space-y-5 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-[20px] font-bold text-ink">
            {mode === 'signup' ? 'Create Maker Account' : 'Sign in to AIRABoost'}
          </h1>
          <p className="text-[12.5px] text-muted">
            Save AI launches, bookmarks, and maker workspace data.
          </p>
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-sunk p-1 border border-line text-[12px] font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg(null);
            }}
            className={`py-1.5 rounded-lg transition-colors ${
              mode === 'signup' ? 'bg-surface text-ink shadow-2xs' : 'text-muted hover:text-ink'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg(null);
            }}
            className={`py-1.5 rounded-lg transition-colors ${
              mode === 'login' ? 'bg-surface text-ink shadow-2xs' : 'text-muted hover:text-ink'
            }`}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label htmlFor="maker-name" className="block text-[12px] font-medium text-ink-soft mb-1">
                Full name
              </label>
              <input
                id="maker-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or studio"
                className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink placeholder:text-faint focus:outline-none focus:border-ink"
              />
            </div>
          )}

          <div>
            <label htmlFor="maker-email" className="block text-[12px] font-medium text-ink-soft mb-1">
              Email address
            </label>
            <input
              id="maker-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourdomain.com"
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink placeholder:text-faint focus:outline-none focus:border-ink"
            />
          </div>

          <div>
            <label htmlFor="maker-password" className="block text-[12px] font-medium text-ink-soft mb-1">
              Password
            </label>
            <input
              id="maker-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink placeholder:text-faint focus:outline-none focus:border-ink"
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] text-red-600 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[12px] text-emerald-700 dark:text-emerald-300">
              {infoMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[13px] font-semibold transition-colors disabled:opacity-60"
          >
            {loading
              ? 'Please wait...'
              : mode === 'signup'
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <p className="text-[11px] text-faint text-center">
          By continuing, you agree to our{' '}
          <button type="button" onClick={() => onNavigate('/terms')} className="underline">
            Terms
          </button>{' '}
          and{' '}
          <button type="button" onClick={() => onNavigate('/privacy')} className="underline">
            Privacy Policy
          </button>
          .
        </p>
      </div>
    </div>
  );
};

/* ========================= STATIC INFO PAGES ========================= */
export const StaticInfoPage: React.FC<{
  title: string;
  subtitle: string;
  body: string[];
  onNavigate: (r: RoutePath) => void;
}> = ({ title, subtitle, body, onNavigate }) => (
  <div className="px-4 sm:px-6 py-8 max-w-3xl mx-auto space-y-5">
    <div>
      <h1 className="text-[24px] font-bold tracking-tight text-ink">{title}</h1>
      <p className="text-[13px] text-muted mt-1">{subtitle}</p>
    </div>
    <div className="rounded-2xl border border-line bg-surface p-5 space-y-3 text-[13.5px] text-ink-soft leading-relaxed">
      {body.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
    <button
      type="button"
      onClick={() => onNavigate('/')}
      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink hover:underline"
    >
      Back to Launch weeks <ArrowUpRight className="w-3.5 h-3.5" />
    </button>
  </div>
);
