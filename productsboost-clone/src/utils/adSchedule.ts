import { AdSpotType } from '../types';

export interface AdDayProgress {
  currentDay: number;
  totalDays: number;
  shortLabel: string;
  compactLabel: string;
  percent: number;
}

const DEMO_START_DATE_BY_ID: Record<string, string> = {
  'uiux-featured-spot': '2026-12-07',
  'uiux-sidebar-spot-1': '2026-12-07',
  'demo-sidebar-2': '2026-12-06',
};

export function getTodayDateIST(): string {
  const istMs = Date.now() + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

function parseIsoUtcMidnight(dateStr: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const ms = Date.parse(`${dateStr}T00:00:00Z`);
  return Number.isFinite(ms) ? ms : null;
}

/**
 * Computes the active day counter (e.g. "2/7 day" or "1/30 day") for any ad placement
 * using its startDate (IST) and total durationDays, automatically advancing daily.
 */
export function getAdDayProgress(input: {
  id?: string;
  spot?: AdSpotType;
  weekLabel?: string;
  startDate?: string;
  durationDays?: number;
}): AdDayProgress {
  const inferredTotal =
    input.spot === 'floating' || /30\s*days|1\s*month/i.test(input.weekLabel || '') ? 30 : 7;
  const totalDays = Math.max(1, input.durationDays || inferredTotal);

  const todayStr = getTodayDateIST();
  const resolvedStart =
    input.startDate || (input.id ? DEMO_START_DATE_BY_ID[input.id] : undefined) || todayStr;

  const todayMs = parseIsoUtcMidnight(todayStr) ?? 0;
  const startMs = parseIsoUtcMidnight(resolvedStart) ?? todayMs;

  const elapsedDays = Math.floor((todayMs - startMs) / 86_400_000) + 1;
  const currentDay = Math.min(totalDays, Math.max(1, elapsedDays));
  const percent = Math.round((currentDay / totalDays) * 100);

  return {
    currentDay,
    totalDays,
    shortLabel: `${currentDay}/${totalDays} day`,
    compactLabel: `${currentDay}/${totalDays}d`,
    percent,
  };
}
