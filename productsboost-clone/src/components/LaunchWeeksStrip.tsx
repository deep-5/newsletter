import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { WeekInfo } from '../types';
import { WEEKS_DATA } from '../data/mockData';
import { useWeekTimeLeft } from './Countdown';

interface LaunchWeeksStripProps {
  selectedWeek: number;
  onSelectWeek: (week: number) => void;
}

const DEC_2026_ROWS = [
  { week: 49, days: [30, 1, 2, 3, 4, 5, 6], currentMonthFlags: [false, true, true, true, true, true, true], status: 'live' as const },
  { week: 50, days: [7, 8, 9, 10, 11, 12, 13], currentMonthFlags: [true, true, true, true, true, true, true], status: 'upcoming' as const },
  { week: 51, days: [14, 15, 16, 17, 18, 19, 20], currentMonthFlags: [true, true, true, true, true, true, true], status: 'upcoming' as const },
  { week: 52, days: [21, 22, 23, 24, 25, 26, 27], currentMonthFlags: [true, true, true, true, true, true, true], status: 'upcoming' as const },
  { week: 53, days: [28, 29, 30, 31, 1, 2, 3], currentMonthFlags: [true, true, true, true, false, false, false], status: 'upcoming' as const },
];

export const LaunchWeeksStrip: React.FC<LaunchWeeksStripProps> = ({
  selectedWeek,
  onSelectWeek,
}) => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const liveWeekTimeLeft = useWeekTimeLeft();
  const todayDate = new Date().getDate();

  const currentInfo: WeekInfo =
    WEEKS_DATA.find((w) => w.week === selectedWeek) || WEEKS_DATA[8];

  const timelineWeeks = WEEKS_DATA.filter((w) => w.week >= 41 && w.week <= 49);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    if (calendarOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [calendarOpen]);

  return (
    <nav
      aria-label="Launch weeks"
      className="sticky top-16 z-20 bg-[var(--color-glass-strong)] backdrop-blur-md dot-border-b px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 relative"
    >
      {/* Left Week Selector Box */}
      <div className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-1.5 py-1 shadow-2xs shrink-0">
        <button
          type="button"
          onClick={() => onSelectWeek(Math.max(41, selectedWeek - 1))}
          disabled={selectedWeek <= 41}
          aria-label="Previous week"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="px-2 py-0.5">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-ink leading-none">
              {currentInfo.label}
            </span>
            {currentInfo.status === 'live' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink text-paper px-1.5 py-0.5 text-[10px] font-semibold leading-none">
                <span className="w-1.5 h-1.5 rounded-full bg-paper animate-pulse" />
                Live
              </span>
            )}
            {currentInfo.status === 'upcoming' && (
              <span className="inline-flex items-center rounded-full bg-sunk border border-line px-1.5 py-0.5 text-[10px] font-medium text-muted leading-none">
                Upcoming
              </span>
            )}
          </div>
          <div className="text-[11px] text-muted mt-1 leading-none whitespace-nowrap">
            {currentInfo.dateRange}
            {currentInfo.status === 'live'
              ? ` · ${liveWeekTimeLeft}`
              : currentInfo.timeLeft
                ? ` · ${currentInfo.timeLeft}`
                : ''}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectWeek(Math.min(50, selectedWeek + 1))}
          disabled={selectedWeek >= 50}
          aria-label="Next week"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-muted hover:text-ink hover:bg-sunk disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Center Horizontal Timeline Dots (41..49) */}
      <div className="hidden md:flex flex-1 items-center justify-center px-2 min-w-0">
        <div className="relative w-full max-w-[360px] flex items-center justify-between pt-3 pb-4">
          {/* Connecting track line */}
          <div className="absolute left-2 right-2 top-[22px] h-[1.5px] bg-line" />

          {timelineWeeks.map((w) => {
            const active = w.week === selectedWeek;
            return (
              <button
                key={w.week}
                type="button"
                onClick={() => onSelectWeek(w.week)}
                className="relative flex flex-col items-center group z-10 px-1"
                title={`${w.label} (${w.dateRange})`}
              >
                {/* Month tag above */}
                <span className="h-3 text-[8.5px] font-mono font-semibold uppercase tracking-wider text-faint mb-1">
                  {w.monthLabel || ''}
                </span>

                {/* Dot */}
                <span className="relative flex items-center justify-center w-3.5 h-3.5">
                  {active && (
                    <span className="absolute inset-0 rounded-full bg-ink/20 animate-ping" />
                  )}
                  <span
                    className={`rounded-full transition-all ${
                      active
                        ? 'w-2.5 h-2.5 bg-ink ring-2 ring-surface'
                        : 'w-2 h-2 bg-dot group-hover:bg-ink-soft'
                    }`}
                  />
                </span>

                {/* Number pill below */}
                <span
                  className={`mt-1.5 text-[10px] font-mono leading-none px-1.5 py-0.5 rounded-md transition-colors ${
                    active
                      ? 'bg-ink text-paper font-bold'
                      : 'text-faint group-hover:text-ink'
                  }`}
                >
                  {w.week}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Calendar Button + Popover */}
      <div className="relative shrink-0" ref={popoverRef}>
        <button
          type="button"
          onClick={() => setCalendarOpen((v) => !v)}
          aria-label="Pick a week from the calendar"
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors shadow-2xs ${
            calendarOpen
              ? 'border-ink bg-sunk text-ink'
              : 'border-line bg-surface text-muted hover:text-ink hover:border-line-strong'
          }`}
        >
          <CalendarIcon className="w-4 h-4" strokeWidth={1.8} />
        </button>

        {calendarOpen && (
          <div className="absolute right-0 mt-2 w-[300px] rounded-2xl border border-line bg-surface shadow-2xl p-3.5 z-50">
            {/* Popover Header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <button
                type="button"
                onClick={() => {
                  onSelectWeek(46);
                  setCalendarOpen(false);
                }}
                className="w-7 h-7 rounded-lg hover:bg-sunk flex items-center justify-center text-muted hover:text-ink"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[13px] font-semibold text-ink">December 2026</span>
              <button
                type="button"
                onClick={() => {
                  onSelectWeek(50);
                  setCalendarOpen(false);
                }}
                className="w-7 h-7 rounded-lg hover:bg-sunk flex items-center justify-center text-muted hover:text-ink"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekday Headings */}
            <div className="grid grid-cols-8 gap-1 text-center text-[10px] font-mono text-faint mb-1.5 px-1">
              <span />
              <span>M</span>
              <span>T</span>
              <span>W</span>
              <span>T</span>
              <span>F</span>
              <span>S</span>
              <span>S</span>
            </div>

            {/* Week Rows */}
            <div className="space-y-1">
              {DEC_2026_ROWS.map((row) => {
                const isSelected = selectedWeek === row.week || (row.week > 50 && selectedWeek === 50);
                const isLiveRow = row.week === 49;
                return (
                  <button
                    key={row.week}
                    type="button"
                    onClick={() => {
                      onSelectWeek(Math.min(50, row.week));
                      setCalendarOpen(false);
                    }}
                    className={`w-full grid grid-cols-8 items-center gap-1 rounded-xl px-1 py-1.5 text-[11.5px] transition-colors ${
                      isLiveRow
                        ? 'bg-ink text-paper font-semibold'
                        : isSelected
                          ? 'bg-sunk text-ink font-semibold'
                          : 'hover:bg-sunk text-ink-soft'
                    }`}
                  >
                    <span className="flex items-center justify-center">
                      {isLiveRow ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-paper" />
                      ) : (
                        <CalendarIcon className="w-3 h-3 opacity-45" />
                      )}
                    </span>
                    {row.days.map((d, idx) => {
                      const isToday = isLiveRow && d === todayDate;
                      return (
                        <span
                          key={`${row.week}-${idx}`}
                          className={`h-6 w-6 mx-auto rounded-full flex items-center justify-center tabular-nums ${
                            isToday
                              ? 'bg-paper text-ink font-bold shadow-xs'
                              : !row.currentMonthFlags[idx]
                                ? isLiveRow
                                  ? 'opacity-55'
                                  : 'text-faint'
                                : ''
                          }`}
                        >
                          {d}
                        </span>
                      );
                    })}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-3 pt-2.5 border-t border-line flex items-center justify-between text-[10.5px] text-muted px-1">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Results
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                  Live
                </span>
                <span className="flex items-center gap-1">
                  <CalendarIcon className="w-3 h-3 opacity-60" />
                  Upcoming
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectWeek(49);
                  setCalendarOpen(false);
                }}
                className="font-semibold text-ink hover:underline"
              >
                Today
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
