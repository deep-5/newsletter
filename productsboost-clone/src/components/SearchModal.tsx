import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Shuffle, Sparkles } from 'lucide-react';
import { LaunchProduct, RoutePath } from '../types';
import { ProductLogoTile } from './Icons';
import {
  INITIAL_PROPRIETARY_TARGETS,
  ProprietaryTarget,
} from '../data/openAlternativesData';
import { CLAUDE_SKILLS_DATA, ClaudeSkillItem } from '../data/claudeSkillsData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  products: LaunchProduct[];
  onNavigate: (route: RoutePath) => void;
  onRecordSearch?: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  products,
  onNavigate,
  onRecordSearch,
}) => {
  const [query, setQuery] = useState('');
  const [altTargets, setAltTargets] = useState<ProprietaryTarget[]>(
    INITIAL_PROPRIETARY_TARGETS
  );
  const [skillsList, setSkillsList] = useState<ClaudeSkillItem[]>(CLAUDE_SKILLS_DATA);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      if (altTargets.length <= INITIAL_PROPRIETARY_TARGETS.length) {
        fetch('/data/openalternatives.json')
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && Array.isArray(data.proprietary) && data.proprietary.length > 0) {
              setAltTargets(data.proprietary);
            }
          })
          .catch(() => {});
      }
      if (skillsList.length <= CLAUDE_SKILLS_DATA.length) {
        fetch('/data/claude_skills.json')
          .then((res) => (res.ok ? res.json() : null))
          .then((data: ClaudeSkillItem[] | null) => {
            if (Array.isArray(data) && data.length > 0) {
              setSkillsList(data);
            }
          })
          .catch(() => {});
      }
    } else {
      setQuery('');
    }
  }, [open, altTargets.length, skillsList.length]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q)
      )
    : products.slice(0, 6);

  const altResults = q
    ? altTargets
        .filter(
          (a) =>
            a.name.toLowerCase().includes(q) ||
            a.description.toLowerCase().includes(q) ||
            a.slug.toLowerCase().includes(q)
        )
        .slice(0, 4)
    : [];

  const skillResults = q
    ? skillsList.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.repo.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-line">
          <Search className="w-4 h-4 text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools, categories, or software alternatives…"
            className="flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-muted hover:text-ink hover:bg-sunk"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
          {altResults.length > 0 && (
            <div className="pb-1.5 mb-1.5 border-b border-line">
              <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-faint">
                Open Source Alternatives
              </div>
              {altResults.map((alt) => (
                <button
                  key={alt.slug}
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate(`/alternatives/${alt.slug}`);
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-sunk text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg border border-line bg-sunk flex items-center justify-center shrink-0 overflow-hidden p-1">
                      {alt.favicon ? (
                        <img src={alt.favicon} alt={alt.name} className="w-full h-full object-contain" />
                      ) : (
                        <Shuffle className="w-3.5 h-3.5 text-muted" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-ink truncate">
                        {alt.name} Alternatives
                      </div>
                      <div className="text-[11.5px] text-muted truncate">{alt.description}</div>
                    </div>
                  </div>
                  <span className="text-[10.5px] rounded-md border border-line bg-surface px-2 py-0.5 text-muted shrink-0">
                    {alt.count || alt.matchedCount} alts
                  </span>
                </button>
              ))}
            </div>
          )}

          {skillResults.length > 0 && (
            <div className="pb-1.5 mb-1.5 border-b border-line">
              <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-faint">
                Claude Skills
              </div>
              {skillResults.map((sk) => (
                <button
                  key={sk.skillUrl}
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('/skills');
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-sunk text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg border border-line bg-sunk flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[#0367FC]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-ink truncate">
                        {sk.name} <span className="text-[11px] font-normal text-muted">· {sk.repo}</span>
                      </div>
                      <div className="text-[11.5px] text-muted truncate">{sk.description}</div>
                    </div>
                  </div>
                  <span className="text-[10.5px] rounded-md border border-line bg-surface px-2 py-0.5 text-muted shrink-0">
                    {sk.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.slice(0, 8).map((item) => (
            <button
              key={item.id}
              type="button"
                onClick={() => {
                  if (q.length >= 2) onRecordSearch?.(q);
                  onClose();
                  onNavigate(`/p/${item.slug}`);
                }}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-sunk text-left transition-colors"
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
                  <div className="text-[13px] font-semibold text-ink truncate">
                    {item.name}
                  </div>
                  <div className="text-[11.5px] text-muted truncate">{item.tagline}</div>
                </div>
              </div>
              <span className="text-[10.5px] rounded-md border border-line bg-surface px-2 py-0.5 text-muted shrink-0">
                {item.category}
              </span>
            </button>
          ))}

          {results.length === 0 && altResults.length === 0 && skillResults.length === 0 && (
            <div className="py-10 text-center text-[13px] text-muted">
              No launches or alternatives found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-line bg-sunk/50 flex items-center justify-between text-[11px] text-muted">
          <span>Press Esc to close</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/categories');
            }}
            className="inline-flex items-center gap-1 font-semibold text-ink hover:underline"
          >
            <span>Browse all categories</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
