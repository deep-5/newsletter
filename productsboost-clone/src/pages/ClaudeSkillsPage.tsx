import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Search,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import {
  CLAUDE_SKILL_CATEGORIES,
  CLAUDE_SKILLS_DATA,
  CLAUDE_SKILLS_HEADER,
  ClaudeSkillItem,
} from '../data/claudeSkillsData';

function parseCompactMetric(label: string): number {
  const m = label.match(/([\d.]+)\s*([MK]?)/i);
  if (!m) return 0;
  const num = parseFloat(m[1]) || 0;
  const unit = (m[2] || '').toUpperCase();
  if (unit === 'M') return num * 1_000_000;
  if (unit === 'K') return num * 1_000;
  return num;
}

export const ClaudeSkillsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All skills');
  const [sortBy, setSortBy] = useState<'installs' | 'stars'>('installs');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pb_claude_skill_favs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedSkill, setSelectedSkill] = useState<ClaudeSkillItem | null>(null);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const toggleFavorite = (skillUrl: string) => {
    setFavorites((prev) => {
      const next = prev.includes(skillUrl)
        ? prev.filter((id) => id !== skillUrl)
        : [...prev, skillUrl];
      try {
        localStorage.setItem('pb_claude_skill_favs', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const copyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopiedCmd(cmd);
    window.setTimeout(() => setCopiedCmd(null), 2000);
  };

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CLAUDE_SKILLS_DATA.filter((item) => {
      if (selectedCategory !== 'All skills' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.repo.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'stars') {
      return [...list].sort(
        (a, b) => parseCompactMetric(b.stars) - parseCompactMetric(a.stars)
      );
    }
    return [...list].sort((a, b) => a.rank - b.rank);
  }, [query, selectedCategory, sortBy]);

  const activeCategoryObj = CLAUDE_SKILL_CATEGORIES.find(
    (c) => c.name === selectedCategory
  );

  return (
    <div className="px-3 sm:px-5 py-6 space-y-5">
      {/* Header matching claudeskills.info/skills/ verbatim */}
      <header className="space-y-2.5">
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          {CLAUDE_SKILLS_HEADER.title}
        </h1>
        <p className="text-[13.5px] text-muted max-w-3xl leading-relaxed">
          {CLAUDE_SKILLS_HEADER.subtitle}
        </p>

        {/* Search Input */}
        <div className="pt-1 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills by name, repo, or keyword…"
              className="w-full h-10 rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink placeholder:text-faint focus:outline-none focus:border-[#0367FC]"
            />
          </div>
          <div
            role="group"
            aria-label="Sort skills"
            className="inline-flex rounded-xl border border-line bg-surface p-0.5 text-[12px]"
          >
            <button
              type="button"
              onClick={() => setSortBy('installs')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                sortBy === 'installs'
                  ? 'bg-[#0367FC] text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Installs
            </button>
            <button
              type="button"
              onClick={() => setSortBy('stars')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                sortBy === 'stars'
                  ? 'bg-[#0367FC] text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              ★ Stars
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Category Dropdown */}
      <div className="lg:hidden">
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full h-10 rounded-xl border border-line bg-surface px-3 text-[13px] text-ink"
        >
          {CLAUDE_SKILL_CATEGORIES.map((cat) => (
            <option key={cat.name} value={cat.name}>
              {cat.name} ({cat.count.toLocaleString()})
            </option>
          ))}
        </select>
      </div>

      {/* Two-Column Directory Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: 61 Categories */}
        <aside
          aria-label="Catalog categories"
          className="hidden lg:block lg:col-span-3 rounded-2xl border border-line bg-surface p-3 max-h-[75vh] overflow-y-auto sticky top-16 space-y-1"
        >
          <div className="px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-faint">
            CATEGORIES
          </div>
          {CLAUDE_SKILL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full flex items-baseline justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors ${
                  active
                    ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] font-semibold text-[#0367FC] dark:text-[#66a3ff]'
                    : 'text-ink-soft hover:bg-sunk/60 hover:text-ink'
                }`}
              >
                <span className="truncate text-left">{cat.name}</span>
                <span className="text-[11px] text-muted tabular-nums shrink-0">
                  {cat.count.toLocaleString()}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Main Skills List */}
        <div className="lg:col-span-9 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted">
            <span>
              {query.trim() || selectedCategory !== 'All skills'
                ? `${filteredSkills.length} matching · ${activeCategoryObj ? `${activeCategoryObj.count.toLocaleString()} in ${selectedCategory}` : ''} · sorted by ${sortBy}`
                : sortBy === 'stars'
                  ? '42,828 skills · sorted by stars'
                  : CLAUDE_SKILLS_HEADER.listHeader}
            </span>
            {activeCategoryObj && selectedCategory !== 'All skills' && (
              <a
                href={activeCategoryObj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0367FC] hover:underline font-medium"
              >
                <span>{selectedCategory} on claudeskills.info</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          {filteredSkills.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-6 text-center space-y-2.5">
              <div className="text-[13.5px] font-semibold text-ink">
                {selectedCategory}
              </div>
              {activeCategoryObj && (
                <a
                  href={activeCategoryObj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0367FC] text-white px-3.5 py-2 text-[12px] font-semibold"
                >
                  <span>{activeCategoryObj.count.toLocaleString()} skills</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ) : (
            <ul
              aria-label="Claude Skills"
              className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden"
            >
              {filteredSkills.map((skill) => {
                const isFav = favorites.includes(skill.skillUrl);
                return (
                  <li
                    key={skill.skillUrl}
                    onClick={() => setSelectedSkill(skill)}
                    className="px-3.5 py-3 flex items-center gap-3 hover:bg-sunk/40 cursor-pointer transition-colors"
                  >
                    <span className="w-7 text-center text-[13px] font-bold tabular-nums text-muted shrink-0">
                      {skill.rank}
                    </span>

                    <img
                      src={`https://github.com/${encodeURIComponent(skill.owner)}.png?size=72`}
                      alt={skill.owner}
                      loading="lazy"
                      className="w-9 h-9 rounded-lg border border-line bg-sunk object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-[13.5px] font-semibold text-ink">
                          {skill.name}
                        </span>
                        <span className="text-[11.5px] text-muted">
                          {skill.repo}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-muted truncate mt-0.5">
                        {skill.description}
                      </p>
                    </div>

                    <span className="hidden xl:block w-32 text-[11.5px] text-muted truncate shrink-0">
                      {skill.category}
                    </span>

                    <div className="hidden sm:block w-24 text-right shrink-0">
                      <div className="text-[12.5px] font-bold text-ink tabular-nums">
                        {skill.installs.replace(' installs', '')}
                      </div>
                      <div className="text-[10.5px] text-muted">installs</div>
                    </div>

                    <div className="hidden sm:block w-24 text-right shrink-0">
                      <div className="text-[12.5px] font-bold text-ink tabular-nums inline-flex items-center justify-end gap-1">
                        <span className="text-amber-500">★</span>
                        <span>{skill.stars.replace(' stars', '')}</span>
                      </div>
                      <div className="text-[10.5px] text-muted">stars</div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(skill.skillUrl);
                      }}
                      aria-label={`Favorite ${skill.name}`}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        isFav
                          ? 'border-amber-400 bg-amber-400/15 text-amber-500'
                          : 'border-line bg-surface text-muted hover:text-ink'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Skill Detail Modal (verbatim fields + install command only) */}
      {selectedSkill && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-line bg-surface p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={`https://github.com/${encodeURIComponent(selectedSkill.owner)}.png?size=72`}
                  alt={selectedSkill.owner}
                  className="w-10 h-10 rounded-xl border border-line shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-[17px] font-bold text-ink truncate">
                    {selectedSkill.name}
                  </h2>
                  <div className="text-[12px] text-muted">
                    {selectedSkill.repo} · {selectedSkill.category}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-muted hover:text-ink p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13px] text-ink-soft leading-relaxed">
              {selectedSkill.description}
            </p>

            <div className="flex items-center gap-4 text-[12px] text-ink">
              <span className="font-semibold tabular-nums">{selectedSkill.installs}</span>
              <span className="font-semibold tabular-nums">★ {selectedSkill.stars}</span>
            </div>

            <div className="rounded-xl border border-line bg-sunk/60 p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Claude Code
                </span>
                <button
                  type="button"
                  onClick={() => copyCommand(selectedSkill.installCommand)}
                  className="inline-flex items-center gap-1 text-[#0367FC] hover:underline"
                >
                  {copiedCmd === selectedSkill.installCommand ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <code className="block text-[11.5px] font-mono text-ink break-all">
                {selectedSkill.installCommand}
              </code>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <a
                href={selectedSkill.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3.5 rounded-xl border border-line text-[12px] font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-sunk"
              >
                <span>{selectedSkill.repo}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={selectedSkill.skillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-4 rounded-xl bg-[#0367FC] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#0255d4]"
              >
                <span>claudeskills.info</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
