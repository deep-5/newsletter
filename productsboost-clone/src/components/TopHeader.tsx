import React, { useEffect, useRef, useState } from 'react';
import { LayoutDashboard, LogOut, Megaphone, Menu, Plus, Search, CirclePlus } from 'lucide-react';
import { RoutePath } from '../types';
import { AiraBoostLogo } from './Icons';
import { useWeekTimeLeft } from './Countdown';

interface TopHeaderProps {
  onNavigate: (route: RoutePath) => void;
  onOpenSearch: () => void;
  onOpenMenu?: () => void;
  userEmail: string | null;
  onSignOut: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onNavigate,
  onOpenSearch,
  onOpenMenu,
  userEmail,
  onSignOut,
}) => {
  const weekTimeLeft = useWeekTimeLeft();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    if (profileOpen) document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [profileOpen]);

  const userInitial = userEmail ? userEmail.trim().charAt(0).toUpperCase() || 'U' : '';

  return (
    <header className="sticky top-0 z-30 h-16 px-3 sm:px-5 flex items-center justify-between gap-3 bg-[var(--color-glass-strong)] backdrop-blur-md border-b border-line">
      {/* Left: Mobile Menu + Brand + Divider + Live Week Pill */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {onOpenMenu && (
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden w-8 h-8 rounded-lg border border-line bg-surface flex items-center justify-center text-muted hover:text-ink shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2 group shrink-0"
        >
          <AiraBoostLogo size={28} />
          <span className="tracking-[-0.03em] text-[17px] sm:text-[18px] text-ink leading-none">
            <span className="font-extrabold">aira</span>
            <span className="font-normal italic">boost</span>
          </span>
        </button>

        <div className="hidden sm:block h-5 w-px bg-line shrink-0" />

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-sunk/70 hover:bg-sunk px-2.5 py-1 text-[12px] text-ink-soft transition-colors whitespace-nowrap"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-live" />
          </span>
          <span className="font-semibold text-ink">Week 49</span>
          <span className="text-muted">· {weekTimeLeft}</span>
        </button>
      </div>

      {/* Right: Mobile Search + Advertise + Avatar/Sign in + Submit launch */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-line bg-surface flex items-center justify-center text-muted hover:text-ink"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/sponsor')}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface hover:bg-sunk px-2.5 py-1.5 text-[12.5px] font-medium text-ink-soft hover:text-ink transition-colors whitespace-nowrap"
        >
          <Megaphone className="w-3.5 h-3.5 text-muted" />
          <span>Advertise</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/submit')}
          className="inline-flex items-center gap-1 sm:gap-1.5 rounded-lg bg-ink text-paper px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[12px] sm:text-[12.5px] font-semibold hover:opacity-90 transition-opacity shadow-xs whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
          <span className="sm:hidden">Submit</span>
          <span className="hidden sm:inline">Submit launch</span>
        </button>

        {userEmail ? (
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-label="Account menu"
              aria-expanded={profileOpen}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] text-white text-[13px] font-bold flex items-center justify-center border border-white/20 shadow-xs hover:opacity-90 transition-opacity shrink-0"
            >
              {userInitial}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-surface shadow-xl p-1.5 z-50">
                <div className="px-3 py-2 border-b border-line mb-1">
                  <div className="text-[11px] font-medium text-muted">Signed in as</div>
                  <div className="text-[12.5px] font-semibold text-ink truncate mt-0.5">
                    {userEmail}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onNavigate('/dashboard');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12.5px] text-ink-soft hover:text-ink hover:bg-sunk text-left transition-colors"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-muted" />
                  <span>My launches &amp; saved</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onNavigate('/submit');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12.5px] text-ink-soft hover:text-ink hover:bg-sunk text-left transition-colors"
                >
                  <CirclePlus className="w-3.5 h-3.5 text-muted" />
                  <span>Submit launch</span>
                </button>
                <div className="my-1 border-t border-line" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onSignOut();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12.5px] text-red-600 dark:text-red-400 hover:bg-sunk text-left transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('/login')}
            className="text-[12.5px] sm:text-[13px] font-medium text-ink-soft hover:text-ink px-1.5 sm:px-2 py-1.5 transition-colors whitespace-nowrap"
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  );
};
