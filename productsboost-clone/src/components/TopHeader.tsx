import React, { useEffect, useRef, useState } from 'react';
import {
  CirclePlus,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
} from 'lucide-react';
import { RoutePath, ThemeMode } from '../types';
import { AiraBoostLogo } from './Icons';

interface TopHeaderProps {
  onNavigate: (route: RoutePath) => void;
  onOpenSearch: () => void;
  onOpenMenu?: () => void;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  userEmail: string | null;
  onSignOut: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onNavigate,
  onOpenSearch,
  onOpenMenu,
  theme,
  onChangeTheme,
  userEmail,
  onSignOut,
}) => {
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
  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const handleToggleDark = () => {
    onChangeTheme(isDark ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-30 h-16 px-3 sm:px-5 flex items-center justify-between gap-3 bg-[var(--color-glass-strong)] backdrop-blur-md border-b border-line">
      {/* Left: Mobile Menu + Brand */}
      <div className="flex items-center gap-2.5 min-w-0">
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
          className="flex items-center gap-2.5 group shrink-0"
        >
          <AiraBoostLogo size={30} />
          <span className="tracking-[-0.03em] text-[18px] text-ink leading-none font-bold">
            airaboost
          </span>
        </button>
      </div>

      {/* Right: Mobile Search + Launch Pill + Theme Toggle + Sign in / Profile */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="lg:hidden w-8 h-8 rounded-lg border border-line bg-surface flex items-center justify-center text-muted hover:text-ink"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/submit')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] dark:bg-white text-white dark:text-[#0f172a] pl-2 pr-3.5 py-1.5 text-[12.5px] font-semibold hover:opacity-90 transition-opacity shadow-xs whitespace-nowrap"
        >
          <span className="w-5 h-5 rounded-full bg-[#a3e635] text-[#0f172a] flex items-center justify-center shrink-0">
            <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
          </span>
          <span>Launch</span>
        </button>

        <button
          type="button"
          onClick={handleToggleDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 rounded-xl border border-line bg-surface hover:bg-sunk flex items-center justify-center text-ink-soft hover:text-ink transition-colors shrink-0"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface hover:bg-sunk px-3 py-1.5 text-[12.5px] font-medium text-ink transition-colors whitespace-nowrap"
          >
            <LogIn className="w-3.5 h-3.5 text-muted" />
            <span>Sign in</span>
          </button>
        )}
      </div>
    </header>
  );
};
