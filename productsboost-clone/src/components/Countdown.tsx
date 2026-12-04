import React, { useEffect, useState } from 'react';

// Base remaining seconds matching ~6d 08h 43m 21s
const INITIAL_REMAINING_SECONDS = 6 * 86400 + 8 * 3600 + 43 * 60 + 21;

export function useBlackFridayCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_REMAINING_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_REMAINING_SECONDS));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const totalHours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  return {
    days,
    hours: pad(hours),
    totalHours: String(totalHours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

function computeWeekTimeLeft(): string {
  const now = new Date();
  const day = now.getUTCDay(); // 0 (Sun) .. 6 (Sat)
  const daysUntilSundayEnd = day === 0 ? 0 : 7 - day;
  const endOfWeek = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + daysUntilSundayEnd,
    23,
    59,
    59
  );
  const diffMs = Math.max(0, endOfWeek - now.getTime());
  const totalHours = Math.floor(diffMs / 3600000);
  const d = Math.floor(totalHours / 24);
  const h = totalHours % 24;
  if (d > 0) return `${d}d ${h}h left`;
  const m = Math.floor((diffMs % 3600000) / 60000);
  return `${h}h ${m}m left`;
}

export function useWeekTimeLeft(): string {
  const [label, setLabel] = useState(computeWeekTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setLabel(computeWeekTimeLeft()), 60000);
    return () => clearInterval(id);
  }, []);

  return label;
}

export const SidebarCountdown: React.FC = () => {
  const { days, hours, minutes, seconds } = useBlackFridayCountdown();
  return (
    <span className="font-mono font-semibold text-ink tabular-nums">
      {days}d {hours} : {minutes} : {seconds}
    </span>
  );
};
