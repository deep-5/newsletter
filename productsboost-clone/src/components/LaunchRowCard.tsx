import React from 'react';
import { ArrowUpRight, Bookmark, GitCompare, Globe, MousePointerClick, Tag, Sparkles } from 'lucide-react';
import { LaunchProduct, RoutePath } from '../types';
import {
  FeaturedSparkBadge,
  ProductLogoTile,
  VerifiedBadge,
  VoteArrowIcon,
} from './Icons';

interface LaunchRowCardProps {
  product: LaunchProduct;
  rank: number;
  hasVoted: boolean;
  isSaved?: boolean;
  isCompared?: boolean;
  onToggleVote: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onToggleCompare?: (id: string) => void;
  onNavigate: (route: RoutePath) => void;
  onTrackVisit: (id: string) => void;
  onSelectCategory?: (category: string) => void;
}

export const LaunchRowCard: React.FC<LaunchRowCardProps> = ({
  product,
  rank,
  hasVoted,
  isSaved = false,
  isCompared = false,
  onToggleVote,
  onToggleSave,
  onToggleCompare,
  onNavigate,
  onTrackVisit,
  onSelectCategory,
}) => {
  const isBoosted = Boolean(product.boosted);
  const isFirst = rank === 1;

  const rankBadgeClass =
    rank === 1
      ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] border border-[#0367FC]/30'
      : rank === 2
        ? 'bg-sunk text-ink-soft border border-line-strong'
        : rank === 3
          ? 'bg-sunk text-ink-soft border border-line'
          : 'text-faint';

  return (
    <li
      className={`row-card overflow-hidden flex items-center gap-2.5 sm:gap-4 px-3 sm:px-4 ${
        isBoosted ? 'is-boosted min-h-[100px] py-4' : 'py-3.5'
      }`}
    >
      {/* Rank Badge */}
      <div className="relative flex flex-col items-center justify-center w-7 shrink-0 z-10">
        {isFirst && <FeaturedSparkBadge className="w-3 h-3 mb-0.5" />}
        <span
          className={`w-6 h-6 rounded-full text-[11.5px] font-semibold tabular-nums flex items-center justify-center ${rankBadgeClass}`}
        >
          {rank}
        </span>
      </div>

      {/* Logo Tile */}
      <div
        onClick={() => onNavigate(`/p/${product.slug}`)}
        className="relative shrink-0 cursor-pointer z-10"
      >
        {isFirst || isBoosted ? (
          <div className="featured-frame">
            <div className="featured-frame-inner flex items-center justify-center">
              <ProductLogoTile
                name={product.name}
                bg={product.logoBg}
                fg={product.logoFg}
                icon={product.logoIcon}
                domain={product.domain}
                size="md"
              />
            </div>
          </div>
        ) : (
          <ProductLogoTile
            name={product.name}
            bg={product.logoBg}
            fg={product.logoFg}
            icon={product.logoIcon}
            domain={product.domain}
            size="md"
          />
        )}
      </div>

      {/* Main Details */}
      <div className="flex-1 min-w-0 z-10">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onNavigate(`/p/${product.slug}`)}
            className="text-[14.5px] font-semibold text-ink hover:underline text-left truncate"
          >
            {product.name}
          </button>

          {isBoosted && product.verified && <VerifiedBadge className="w-4 h-4 shrink-0" />}

          {isBoosted && (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#0367FC]/30 bg-[#ebf3ff] dark:bg-[#0c1e3a] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#0367FC] dark:text-[#66a3ff] leading-none">
              <Sparkles className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
        </div>

        <p
          onClick={() => onNavigate(`/p/${product.slug}`)}
          className="text-[12.5px] text-muted line-clamp-2 sm:line-clamp-1 mt-0.5 cursor-pointer leading-snug"
        >
          {product.tagline}
        </p>

        {/* Metadata Row */}
        <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 mt-2 text-[11px] text-muted">
          <button
            type="button"
            onClick={() =>
              onSelectCategory
                ? onSelectCategory(product.category)
                : onNavigate('/categories')
            }
            className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium border bg-sunk border-line text-ink-soft hover:border-line-strong transition-colors"
          >
            <Tag className="w-2.5 h-2.5 opacity-70" />
            <span>{product.category}</span>
          </button>

          <a
            href={product.url}
            target="_blank"
            rel={isBoosted ? 'noopener noreferrer' : 'noopener noreferrer nofollow'}
            onClick={() => onTrackVisit(product.id)}
            className="inline-flex items-center gap-1 hover:text-ink transition-colors truncate max-w-[170px]"
          >
            <Globe className="w-3 h-3 opacity-60 shrink-0" />
            <span className="truncate">{product.domain}</span>
          </a>

          {product.pricing && (
            <span className="rounded bg-sunk px-1.5 py-0.5 text-[#11704b] dark:text-[#6fdcae] font-medium">
              {product.pricing}
            </span>
          )}

          {product.visits > 0 && (
            <>
              <span className="text-faint">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <MousePointerClick className="w-3 h-3 opacity-60" />
                <span>
                  {product.visits} {product.visits === 1 ? 'visit' : 'visits'}
                </span>
              </span>
            </>
          )}

          {product.makerName && product.makerName.toLowerCase() !== product.domain.toLowerCase() && (
            <>
              <span className="hidden sm:inline text-faint">·</span>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                <span
                  className="w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: product.makerColor || '#18181b' }}
                >
                  {product.makerInitial}
                </span>
                <span className="truncate max-w-[110px]">{product.makerName}</span>
              </span>
            </>
          )}
        </div>
      </div>

      {/* Right Actions: Compare + Save + External Visit + Upvote */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 z-10">
        {onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            aria-pressed={isCompared}
            title={isCompared ? 'In comparison tray' : 'Compare side-by-side'}
            className={`hidden sm:flex w-9 h-10 rounded-[10px] border items-center justify-center transition-colors ${
              isCompared
                ? 'border-[#0367FC] bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff]'
                : 'border-line bg-surface hover:bg-sunk hover:border-line-strong text-muted hover:text-ink'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>
        )}

        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            aria-pressed={isSaved}
            className={`hidden sm:flex w-9 h-10 rounded-[10px] border items-center justify-center transition-colors ${
              isSaved
                ? 'border-ink bg-sunk text-ink'
                : 'border-line bg-surface hover:bg-sunk hover:border-line-strong text-muted hover:text-ink'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        )}

        <a
          href={product.url}
          target="_blank"
          rel={isBoosted ? 'noopener noreferrer' : 'noopener noreferrer nofollow'}
          onClick={() => onTrackVisit(product.id)}
          aria-label={`Visit ${product.name}`}
          className="hidden sm:flex w-10 h-10 rounded-[10px] border border-line bg-surface hover:bg-sunk hover:border-line-strong items-center justify-center text-muted hover:text-ink transition-colors"
        >
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <button
          type="button"
          onClick={() => onToggleVote(product.id)}
          aria-pressed={hasVoted}
          className={`vote-btn ${
            isBoosted
              ? `vote-featured ${hasVoted ? 'vote-on' : ''}`
              : hasVoted
                ? 'vote-on'
                : 'vote-off'
          }`}
        >
          <VoteArrowIcon className="w-3.5 h-3.5" active={hasVoted} featured={isBoosted} />
          <span className="leading-none">{product.votes}</span>
        </button>
      </div>
    </li>
  );
};
