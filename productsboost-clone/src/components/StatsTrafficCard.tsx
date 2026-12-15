import React from 'react';
import { WeekInfo } from '../types';

interface StatsTrafficCardProps {
  weekInfo: WeekInfo;
  totalFeatured?: number;
  totalProducts: number;
  totalVisits?: number;
  totalCategories?: number;
}

export const StatsTrafficCard: React.FC<StatsTrafficCardProps> = ({
  weekInfo,
  totalFeatured = 0,
  totalProducts,
  totalVisits = 0,
  totalCategories = 0,
}) => {
  const hasTrafficTelemetry = weekInfo.views24h > 0 || weekInfo.weekViews > 0;

  if (!hasTrafficTelemetry) {
    return (
      <section
        aria-label="Daily directory stats"
        className="rounded-2xl dot-border bg-surface overflow-hidden grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line"
      >
        <div className="p-3.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0">
          <div className="text-[20px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalProducts.toLocaleString()}
          </div>
          <div className="text-[11px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 leading-tight">
            Tools listed
          </div>
          <div className="text-[10px] text-faint mt-0.5">+30 added daily</div>
        </div>

        <div className="p-3.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0 border-l sm:border-l-0 border-line">
          <div className="text-[20px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalCategories.toLocaleString()}
          </div>
          <div className="text-[11px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 leading-tight">
            Categories
          </div>
          <div className="text-[10px] text-faint mt-0.5">multi-category</div>
        </div>

        <div className="p-3.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0">
          <div className="text-[20px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalFeatured.toLocaleString()}
          </div>
          <div className="text-[11px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 leading-tight">
            Featured
          </div>
          <div className="text-[10px] text-faint mt-0.5">verified picks</div>
        </div>

        <div className="p-3.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0 border-l sm:border-l-0 border-line">
          <div className="text-[20px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalVisits.toLocaleString()}
          </div>
          <div className="text-[11px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 leading-tight">
            Outbound visits
          </div>
          <div className="text-[10px] text-faint mt-0.5">tracked clicks</div>
        </div>
      </section>
    );
  }

  const pts = weekInfo.sparkline;
  const width = 240;
  const height = 56;
  const max = Math.max(...pts, 10);
  const min = Math.min(...pts, 0);
  const range = Math.max(max - min, 1);

  const coords = pts.map((v, i) => {
    const x = (i / Math.max(pts.length - 1, 1)) * (width - 8) + 4;
    const y = height - 8 - ((v - min) / range) * (height - 18);
    return { x, y };
  });

  // Build smooth SVG path
  let pathD = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const cx = (curr.x + next.x) / 2;
    pathD += ` Q ${curr.x} ${curr.y}, ${cx} ${(curr.y + next.y) / 2}`;
  }
  const last = coords[coords.length - 1];
  pathD += ` T ${last.x} ${last.y}`;

  const areaD = `${pathD} L ${last.x} ${height} L ${coords[0].x} ${height} Z`;

  return (
    <section
      aria-label={`${weekInfo.label} stats`}
      className="rounded-2xl dot-border bg-surface overflow-hidden flex flex-col md:flex-row"
    >
      {/* Left: 24H Traffic + Sparkline */}
      <div className="md:w-[48%] p-4 sm:p-5 border-b md:border-b-0 md:border-r border-line flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-ink inline-block" />
            <span>24H TRAFFIC</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-ink">
            <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
            <span>{weekInfo.liveUsers} live</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 pt-1">
          <div className="shrink-0">
            <div className="text-[28px] font-semibold leading-none tracking-tight text-ink tabular-nums">
              {weekInfo.views24h.toLocaleString()}
            </div>
            <div className="text-[11.5px] text-muted mt-1.5 leading-tight">
              page views / 24h
            </div>
            <div className="text-[11px] text-faint mt-0.5 leading-tight">
              {weekInfo.users24h.toLocaleString()} users
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-14 overflow-visible">
              <defs>
                <linearGradient id="ember-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-ember)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--color-ember)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={areaD} fill="url(#ember-area)" />
              <path
                d={pathD}
                fill="none"
                stroke="var(--color-ember)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={last.x}
                cy={last.y}
                r="3.2"
                fill="var(--color-ember)"
                stroke="var(--color-surface)"
                strokeWidth="1.5"
              />
            </svg>
            <div className="flex items-center justify-between text-[10px] text-faint mt-0.5">
              <span>24h ago</span>
              <span>Now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: 3 Summary Metrics */}
      <div className="flex-1 min-w-0 grid grid-cols-3 divide-x divide-line">
        <div className="p-2.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0">
          <div className="text-[18px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {weekInfo.weekViews.toLocaleString()}
          </div>
          <div className="text-[10.5px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 sm:mt-2 leading-tight">
            Page views
          </div>
          <div className="text-[9.5px] sm:text-[10.5px] text-faint mt-0.5">selected week</div>
        </div>

        <div className="p-2.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0">
          <div className="text-[18px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalProducts}
          </div>
          <div className="text-[10.5px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 sm:mt-2 leading-tight">
            Products launched
          </div>
          <div className="text-[9.5px] sm:text-[10.5px] text-faint mt-0.5">selected week</div>
        </div>

        <div className="p-2.5 sm:p-4 flex flex-col items-center justify-center text-center min-w-0">
          <div className="text-[18px] sm:text-[24px] font-semibold leading-none text-ink tabular-nums">
            {totalFeatured}
          </div>
          <div className="text-[10.5px] sm:text-[11.5px] font-medium text-ink-soft mt-1.5 sm:mt-2 leading-tight">
            Featured
          </div>
          <div className="text-[9.5px] sm:text-[10.5px] text-faint mt-0.5">verified picks</div>
        </div>
      </div>
    </section>
  );
};
