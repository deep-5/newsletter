import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WEEKS_DATA } from '../data/mockData';

interface LaunchWeeksStripProps {
  selectedWeek: number;
  onSelectWeek: (week: number) => void;
}

export const LaunchWeeksStrip: React.FC<LaunchWeeksStripProps> = ({
  selectedWeek,
  onSelectWeek,
}) => {
  const pillWeeks = WEEKS_DATA.filter((w) => w.week >= 47 && w.week <= 52);

  return (
    <nav
      aria-label="Launch weeks"
      className="px-3 sm:px-5 pt-3 pb-2 flex items-center justify-between gap-2 border-b border-line bg-surface/60"
    >
      <button
        type="button"
        onClick={() => onSelectWeek(Math.max(41, selectedWeek - 1))}
        disabled={selectedWeek <= 41}
        aria-label="Previous week"
        className="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-35 transition-colors shrink-0"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <div className="flex-1 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {pillWeeks.map((w) => {
          const active = w.week === selectedWeek;
          return (
            <button
              key={w.week}
              type="button"
              onClick={() => onSelectWeek(w.week)}
              title={`${w.label} (${w.dateRange})`}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                active
                  ? 'bg-[#0f172a] dark:bg-white text-white dark:text-[#0f172a] font-semibold shadow-2xs'
                  : 'border border-line/80 bg-surface text-muted hover:text-ink hover:border-line-strong'
              }`}
            >
              {w.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onSelectWeek(Math.min(52, selectedWeek + 1))}
        disabled={selectedWeek >= 52}
        aria-label="Next week"
        className="w-8 h-8 rounded-full border border-line bg-surface flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-35 transition-colors shrink-0"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
