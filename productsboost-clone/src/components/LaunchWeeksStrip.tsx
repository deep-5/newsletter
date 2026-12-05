import React from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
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
      className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2.5 border-b border-line bg-surface/80"
    >
      <div className="hidden md:flex items-center gap-1.5 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-muted">
        <CalendarDays className="w-3.5 h-3.5 text-[#0367FC]" />
        <span>Sprints</span>
      </div>

      {/* Original segmented sprint switcher */}
      <div className="flex-1 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar">
        <div className="inline-flex items-center gap-1 rounded-xl bg-sunk p-1 border border-line/80">
          {pillWeeks.map((w) => {
            const active = w.week === selectedWeek;
            return (
              <button
                key={w.week}
                type="button"
                onClick={() => onSelectWeek(w.week)}
                title={`${w.label} (${w.dateRange})`}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-medium whitespace-nowrap transition-all shrink-0 ${
                  active
                    ? 'bg-[#0367FC] text-white font-semibold shadow-2xs'
                    : 'text-muted hover:text-ink hover:bg-surface/80'
                }`}
              >
                {w.status === 'live' && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-[#D2F801]' : 'bg-[#0367FC]'
                    }`}
                  />
                )}
                <span>{w.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped stepper controls on right */}
      <div className="inline-flex items-center rounded-lg border border-line bg-surface overflow-hidden shrink-0">
        <button
          type="button"
          onClick={() => onSelectWeek(Math.max(41, selectedWeek - 1))}
          disabled={selectedWeek <= 41}
          aria-label="Previous week"
          className="w-7 h-7 flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-35 transition-colors border-r border-line"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onSelectWeek(Math.min(52, selectedWeek + 1))}
          disabled={selectedWeek >= 52}
          aria-label="Next week"
          className="w-7 h-7 flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-35 transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
};
