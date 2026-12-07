import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  GitCompare,
  Layers,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { LaunchProduct, RoutePath, ToolReview } from '../types';
import { ProductLogoTile, VerifiedBadge, VoteArrowIcon } from '../components/Icons';
import { CommunityAdBanner } from '../components/CommunityAdBanner';

/* ========================= SIDE-BY-SIDE COMPARE (/compare) ========================= */
export const ToolComparePage: React.FC<{
  products: LaunchProduct[];
  compareIds: string[];
  votedIds: string[];
  savedIds: string[];
  reviews: ToolReview[];
  onToggleCompare: (id: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onToggleVote: (id: string) => void;
  onToggleSave: (id: string) => void;
  onTrackVisit: (id: string) => void;
  onNavigate: (route: RoutePath) => void;
}> = ({
  products,
  compareIds,
  votedIds,
  savedIds,
  reviews,
  onToggleCompare,
  onSetCompareIds,
  onToggleVote,
  onToggleSave,
  onTrackVisit,
  onNavigate,
}) => {
  const [pickerQuery, setPickerQuery] = useState('');

  const comparedTools = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is LaunchProduct => Boolean(p)),
    [products, compareIds]
  );

  const pickerMatches = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    const available = products.filter((p) => !compareIds.includes(p.id));
    if (!q) return available.slice(0, 8);
    return available
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [products, compareIds, pickerQuery]);

  const quickMatchups = useMemo(() => {
    const targetCats = ['DevTools', 'AI Agents', 'Code Assistant', 'Video Generator', 'Writing Assistants'];
    const pairs: { label: string; tools: LaunchProduct[] }[] = [];
    for (const cat of targetCats) {
      const group = products.filter((p) => p.category === cat).slice(0, 3);
      if (group.length >= 2) {
        pairs.push({ label: `${cat} Top Picks`, tools: group });
      }
    }
    if (pairs.length === 0 && products.length >= 2) {
      pairs.push({ label: 'Top Directory Tools', tools: products.slice(0, 3) });
    }
    return pairs.slice(0, 4);
  }, [products]);

  const getAvgRating = (productId: string) => {
    const list = reviews.filter((r) => r.productId === productId);
    if (list.length === 0) return 'No ratings yet';
    const avg = (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1);
    return `${avg} ★ (${list.length})`;
  };

  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-[#0367FC]" />
            <h1 className="text-[22px] font-bold tracking-tight text-ink">
              Compare AI Tools Side-by-Side
            </h1>
          </div>
          <p className="text-[13px] text-muted mt-1">
            Pick up to 3 AI tools to compare pricing, category, community votes, ratings, and features.
          </p>
        </div>

        {comparedTools.length > 0 && (
          <button
            type="button"
            onClick={() => onSetCompareIds([])}
            className="h-9 px-3 rounded-xl border border-line bg-surface hover:bg-sunk text-[12px] font-semibold text-muted hover:text-ink inline-flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      {/* Quick Matchups */}
      {quickMatchups.length > 0 && (
        <div className="rounded-2xl border border-line bg-surface p-4 space-y-2.5">
          <div className="text-[11.5px] font-semibold uppercase tracking-wider text-muted">
            Instant Comparisons
          </div>
          <div className="flex flex-wrap gap-2">
            {quickMatchups.map((m) => (
              <button
                key={m.label}
                type="button"
                onClick={() => onSetCompareIds(m.tools.map((t) => t.id))}
                className="rounded-xl border border-line bg-sunk/60 hover:border-[#0367FC] px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0367FC]" />
                <span>{m.label}: {m.tools.map((t) => t.name).join(' vs ')}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tool Picker when < 3 selected */}
      {comparedTools.length < 3 && (
        <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-[13px] font-bold text-ink">
              Add a tool to compare ({comparedTools.length}/3 selected)
            </div>
            <div className="relative w-full max-w-xs">
              <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Search AI tool to add..."
                className="w-full h-9 rounded-xl border border-line bg-sunk/40 pl-8 pr-3 text-[12.5px] text-ink focus:outline-none focus:border-[#0367FC]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {pickerMatches.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onToggleCompare(tool.id)}
                className="rounded-xl border border-line bg-surface hover:border-[#0367FC] p-2.5 flex items-center justify-between gap-2 text-left transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ProductLogoTile
                    name={tool.name}
                    bg={tool.logoBg}
                    fg={tool.logoFg}
                    icon={tool.logoIcon}
                    domain={tool.domain}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold text-ink truncate">{tool.name}</div>
                    <div className="text-[10.5px] text-muted truncate">{tool.category}</div>
                  </div>
                </div>
                <Plus className="w-4 h-4 text-[#0367FC] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Matrix */}
      {comparedTools.length === 0 ? (
        <div className="rounded-2xl dot-border bg-surface p-10 text-center space-y-3">
          <GitCompare className="w-8 h-8 text-[#0367FC] mx-auto" />
          <div className="text-[15px] font-bold text-ink">No tools in compare yet</div>
          <p className="text-[12.5px] text-muted max-w-md mx-auto">
            Click an Instant Comparison above, search a tool in the picker, or click the Compare icon on any AI tool card.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-surface overflow-x-auto shadow-2xs">
          <table className="w-full min-w-[620px] text-left border-collapse">
            <thead>
              <tr className="border-b border-line bg-sunk/50">
                <th className="p-4 text-[11.5px] font-semibold uppercase tracking-wider text-muted w-40">
                  Feature
                </th>
                {comparedTools.map((tool) => (
                  <th key={tool.id} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        onClick={() => onNavigate(`/p/${tool.slug}`)}
                        className="flex items-center gap-2.5 cursor-pointer group min-w-0"
                      >
                        <ProductLogoTile
                          name={tool.name}
                          bg={tool.logoBg}
                          fg={tool.logoFg}
                          icon={tool.logoIcon}
                          domain={tool.domain}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[14px] font-bold text-ink group-hover:underline truncate">
                              {tool.name}
                            </span>
                            {tool.verified && <VerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                          </div>
                          <div className="text-[11px] font-normal text-muted truncate">
                            {tool.domain}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(tool.id)}
                        aria-label={`Remove ${tool.name}`}
                        className="p-1 rounded-lg text-muted hover:text-ink hover:bg-sunk"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[12.5px]">
              <tr>
                <td className="p-4 font-semibold text-muted">Category</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4">
                    <span className="rounded-md border border-line bg-sunk px-2 py-0.5 text-[11.5px] font-medium text-ink">
                      {t.category}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Pricing Model</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4">
                    <span className="rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[11px] font-bold text-[#161616]">
                      {t.pricing || 'Freemium'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Summary</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4 text-ink-soft leading-relaxed">
                    {t.tagline}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Community Votes</td>
                {comparedTools.map((t) => {
                  const hasVoted = votedIds.includes(t.id);
                  return (
                    <td key={t.id} className="p-4">
                      <button
                        type="button"
                        onClick={() => onToggleVote(t.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-bold ${
                          hasVoted
                            ? 'border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC]'
                            : 'border-line bg-surface text-ink hover:bg-sunk'
                        }`}
                      >
                        <VoteArrowIcon className="w-3 h-3" active={hasVoted} />
                        <span>{t.votes} votes</span>
                      </button>
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">User Rating</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4 font-semibold text-ink">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      {getAvgRating(t.id)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Outbound Visits</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4 text-ink tabular-nums">
                    {t.visits} visits
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Added Date</td>
                {comparedTools.map((t) => (
                  <td key={t.id} className="p-4 text-muted tabular-nums">
                    {t.launchedAt}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-muted">Actions</td>
                {comparedTools.map((t) => {
                  const isSaved = savedIds.includes(t.id);
                  return (
                    <td key={t.id} className="p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={t.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          onClick={() => onTrackVisit(t.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0367FC] hover:bg-[#0255d4] text-white px-3 py-1.5 text-[11.5px] font-semibold"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/p/${t.slug}`)}
                          className="rounded-lg border border-line bg-surface hover:bg-sunk px-2.5 py-1.5 text-[11.5px] font-semibold text-ink"
                        >
                          Reviews
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(t.id)}
                          aria-label={`Bookmark ${t.name}`}
                          className={`p-1.5 rounded-lg border ${
                            isSaved
                              ? 'border-[#0367FC] text-[#0367FC]'
                              : 'border-line text-muted hover:text-ink'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* ========================= CURATED AI STACKS (/stacks) ========================= */
interface StackDefinition {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  categories: string[];
  freeOnly?: boolean;
}

const STACK_DEFINITIONS: StackDefinition[] = [
  {
    id: 'students-free',
    badge: '100% FREE / FREEMIUM',
    title: 'Free AI Stack for Students & Research',
    subtitle: 'Study faster, summarize research papers, write clean notes, and learn coding without paying.',
    categories: ['Learning Tools', 'Research Tools', 'Writing Assistants', 'Document AI', 'Knowledge Management'],
    freeOnly: true,
  },
  {
    id: 'creators-video',
    badge: 'CREATORS PACK',
    title: 'YouTube, Reels & Short-Video Studio',
    subtitle: 'Generate scripts, studio voiceovers, B-roll video clips, and eye-catching thumbnails.',
    categories: ['Video Generator', 'Image Generation', 'Image Editing', 'Music', 'Animation'],
  },
  {
    id: 'founders-coding',
    badge: 'BUILDERS & DEVS',
    title: 'Solo Founder & Vibe-Coding Stack',
    subtitle: 'Go from idea to production app with AI code editors, app builders, and dev tools.',
    categories: ['Code Assistant', 'App Builders', 'DevTools', 'AI Agents'],
  },
  {
    id: 'marketing-growth',
    badge: 'TRAFFIC & SEO',
    title: 'Marketing, SEO & Copywriting Growth Pack',
    subtitle: 'Scale organic SEO articles, social posts, and high-converting landing copy.',
    categories: ['SEO', 'Marketing', 'Copywriting', 'Social Media Tools', 'Sales Tools'],
  },
  {
    id: 'automation-agents',
    badge: 'NO-CODE WORKFLOWS',
    title: 'AI Agents & Business Automation Stack',
    subtitle: 'Automate emails, customer support, data entry, and multi-step workflows 24/7.',
    categories: ['Workflow Automation', 'AI Agents', 'Productivity', 'Customer Support', 'Business Tools'],
  },
  {
    id: 'design-brand',
    badge: 'DESIGN STUDIO',
    title: 'Brand Design, UI & Graphics Pack',
    subtitle: 'Design logos, product mockups, social creatives, and UI assets in minutes.',
    categories: ['Graphic Design', 'Image Generation', 'Image Editing', 'Animation'],
  },
];

export const AiStacksPage: React.FC<{
  products: LaunchProduct[];
  savedIds: string[];
  compareIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onTrackVisit: (id: string) => void;
  onNavigate: (route: RoutePath) => void;
}> = ({
  products,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onSetCompareIds,
  onTrackVisit,
  onNavigate,
}) => {
  const stacks = useMemo(() => {
    return STACK_DEFINITIONS.map((def) => {
      const catSet = new Set(def.categories.map((c) => c.toLowerCase()));
      let matched = products.filter((p) => {
        const inCat =
          catSet.has(p.category.toLowerCase()) ||
          p.tags?.some((t) => catSet.has(t.toLowerCase()));
        if (!inCat) return false;
        if (def.freeOnly && !(p.pricing || 'Freemium').toLowerCase().includes('free')) {
          return false;
        }
        return true;
      });
      if (matched.length < 4) {
        const extra = products.filter(
          (p) => !matched.some((m) => m.id === p.id) && p.category !== 'All'
        );
        matched = [...matched, ...extra].slice(0, 4);
      }
      const ranked = [...matched]
        .sort((a, b) => Number(Boolean(b.boosted)) - Number(Boolean(a.boosted)) || b.votes - a.votes)
        .slice(0, 4);
      return { ...def, tools: ranked };
    });
  }, [products]);

  return (
    <div className="px-3 sm:px-5 py-6 space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2a2a30] bg-[#161616] p-6 sm:p-7 text-white shadow-sm">
        <div
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 103, 252, 0.85) 0%, rgba(3, 103, 252, 0.14) 60%, transparent 80%)',
          }}
        />
        <div className="relative space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D2F801] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#161616]">
            <Layers className="w-3 h-3" />
            CURATED AI WORKFLOW PACKS
          </span>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight leading-tight">
            Ready-made AI Stacks by Goal
          </h1>
          <p className="text-[13px] text-white/75 max-w-xl leading-relaxed">
            Skip the overwhelm — explore tested combinations of AI tools for coding, students, YouTube creators, SEO marketing, and business automation.
          </p>
        </div>
      </section>

      {/* Presented By Community Sponsor */}
      <CommunityAdBanner variant="card" badge="COMMUNITY SPONSOR" />

      {/* Stacks Grid */}
      <div className="grid grid-cols-1 gap-5">
        {stacks.map((stack) => (
          <section
            key={stack.id}
            className="rounded-2xl border border-line bg-surface p-5 space-y-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0367FC]/10 text-[#0367FC] dark:text-[#66a3ff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" />
                  {stack.badge}
                </span>
                <h2 className="text-[17px] font-bold text-ink mt-1.5">{stack.title}</h2>
                <p className="text-[12.5px] text-muted mt-0.5">{stack.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSetCompareIds(stack.tools.slice(0, 3).map((t) => t.id));
                  onNavigate('/compare');
                }}
                className="h-9 px-3.5 rounded-xl bg-[#0367FC] hover:bg-[#0255d4] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <GitCompare className="w-3.5 h-3.5" />
                <span>Compare Stack</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {stack.tools.map((tool) => {
                const isSaved = savedIds.includes(tool.id);
                const isCompared = compareIds.includes(tool.id);
                return (
                  <div
                    key={tool.id}
                    className="rounded-xl border border-line bg-sunk/30 hover:border-line-strong p-3.5 flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div
                      onClick={() => onNavigate(`/p/${tool.slug}`)}
                      className="flex items-start gap-3 cursor-pointer min-w-0"
                    >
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
                          <span className="text-[13.5px] font-bold text-ink truncate hover:underline">
                            {tool.name}
                          </span>
                          {tool.verified && <VerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                        </div>
                        <p className="text-[12px] text-muted line-clamp-2 mt-0.5 leading-snug">
                          {tool.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-line/70">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted">
                        <span className="rounded bg-surface border border-line px-1.5 py-0.5 font-medium text-ink-soft">
                          {tool.category}
                        </span>
                        {tool.pricing && (
                          <span className="rounded bg-sunk px-1.5 py-0.5 text-[#11704b] dark:text-[#6fdcae] font-semibold">
                            {tool.pricing}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleCompare(tool.id)}
                          aria-label={`Compare ${tool.name}`}
                          className={`p-1.5 rounded-lg border ${
                            isCompared
                              ? 'border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC]'
                              : 'border-line bg-surface text-muted hover:text-ink'
                          }`}
                        >
                          <GitCompare className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(tool.id)}
                          aria-label={`Save ${tool.name}`}
                          className={`p-1.5 rounded-lg border ${
                            isSaved
                              ? 'border-[#0367FC] text-[#0367FC]'
                              : 'border-line bg-surface text-muted hover:text-ink'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          onClick={() => onTrackVisit(tool.id)}
                          className="h-7 px-2.5 rounded-lg bg-ink text-paper text-[11px] font-semibold inline-flex items-center gap-1 hover:opacity-90"
                        >
                          <span>Try</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
