import React from 'react';
import { CalendarCheck2 } from 'lucide-react';

export type DailyFeedMode = 'all' | 'today' | 'top' | 'freemium';

interface LaunchWeeksStripProps {
  activeMode: DailyFeedMode;
  onSelectMode: (mode: DailyFeedMode) => void;
  totalCount: number;
  todayCount: number;
  latestDate?: string;
}

export const LaunchWeeksStrip: React.FC<LaunchWeeksStripProps> = ({
  activeMode,
  onSelectMode,
  totalCount,
  todayCount,
  latestDate = '2026-12-05',
}) => {
  const tabs: { id: DailyFeedMode; label: string; dot?: boolean }[] = [
    { id: 'all', label: `All (${totalCount})` },
    { id: 'today', label: `Today (+${todayCount})`, dot: true },
    { id: 'top', label: 'Top voted' },
    { id: 'freemium', label: 'Free & Freemium' },
  ];

  return (
    <nav
      aria-label="Daily directory views"
      className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 border-b border-line bg-surface/80"
    >
      <div className="hidden xl:flex items-center gap-1.5 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-muted">
        <CalendarCheck2 className="w-3.5 h-3.5 text-[#0367FC]" />
        <span>Daily feed</span>
      </div>

      {/* Segmented Daily View Switcher */}
      <div className="flex-1 min-w-0 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar">
        <div className="inline-flex items-center gap-1 rounded-xl bg-sunk p-1 border border-line/80 shrink-0">
          {tabs.map((tab) => {
            const active = tab.id === activeMode;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectMode(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11.5px] sm:text-[12px] font-medium whitespace-nowrap transition-all shrink-0 ${
                  active
                    ? 'bg-[#0367FC] text-white font-semibold shadow-2xs'
                    : 'text-muted hover:text-ink hover:bg-surface/80'
                }`}
              >
                {tab.dot && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-[#D2F801]' : 'bg-[#0367FC]'
                    }`}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-muted shrink-0 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D2F801] ring-1 ring-[#161616]/25" />
        <span>{latestDate}</span>
      </div>
    </nav>
  );
};
