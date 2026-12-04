import React, { useState } from 'react';
import {
  Rocket,
  Sparkles,
  Compass,
  Award,
  LayoutGrid,
  ArrowLeftRight,
  CreditCard,
  Radio,
  PlusSquare,
  FolderKanban,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Monitor,
  Moon,
  type LucideIcon,
} from 'lucide-react';
import { RoutePath, ThemeMode } from '../types';

interface LeftSidebarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenSearch?: () => void;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
}

const EXPLORE_ITEMS: { label: string; route: RoutePath; icon: LucideIcon }[] = [
  { label: 'Launch weeks', route: '/', icon: Rocket },
  { label: 'Product reviews', route: '/products', icon: Sparkles },
  { label: 'Guides', route: '/guides', icon: Compass },
  { label: 'Hall of fame', route: '/leaderboard', icon: Award },
  { label: 'Categories', route: '/categories', icon: LayoutGrid },
  { label: 'Alternatives', route: '/alternatives', icon: ArrowLeftRight },
  { label: 'Pricing', route: '/pricing', icon: CreditCard },
  { label: 'Advertise', route: '/sponsor', icon: Radio },
];

const WORKSPACE_ITEMS: { label: string; route: RoutePath; icon: LucideIcon }[] = [
  { label: 'Submit launch', route: '/submit', icon: PlusSquare },
  { label: 'My launches', route: '/dashboard', icon: FolderKanban },
];

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  currentRoute,
  onNavigate,
  theme,
  onChangeTheme,
}) => {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pb_sidebar_collapsed') === '1';
    } catch {
      return false;
    }
  });

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('pb_sidebar_collapsed', next ? '1' : '0');
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const cycleTheme = () => {
    const next: ThemeMode =
      theme === 'light' ? 'system' : theme === 'system' ? 'dark' : 'light';
    onChangeTheme(next);
  };

  const ActiveThemeIcon = theme === 'dark' ? Moon : theme === 'system' ? Monitor : Sun;

  return (
    <aside
      className={`hidden lg:flex shrink-0 sticky top-0 h-dvh pb-5 pt-3 flex-col gap-4 dot-border-r select-none transition-all duration-200 ${
        collapsed ? 'w-[68px] px-2.5' : 'w-64 px-4'
      }`}
    >
      {/* Top Collapse / Expand Toggle Button */}
      <div>
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`w-full rounded-xl border transition-colors flex items-center ${
            collapsed
              ? 'h-9 justify-center border-[#4f46e5]/30 bg-[#eef2ff] dark:bg-[#1b1e36] text-[#4f46e5] dark:text-[#818cf8] hover:opacity-90'
              : 'h-9 px-3 justify-between border-line bg-surface hover:bg-sunk hover:border-line-strong text-ink shadow-2xs'
          }`}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" strokeWidth={2} />
          ) : (
            <>
              <span className="flex items-center gap-2 text-[12.5px] font-medium text-ink">
                <PanelLeftClose className="w-4 h-4 text-[#4f46e5] dark:text-[#818cf8]" strokeWidth={2} />
                <span>Sidebar</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[10.5px] font-medium text-muted">On</span>
                <span className="w-7 h-4 rounded-full bg-[#4f46e5] p-0.5 flex items-center justify-end transition-colors">
                  <span className="w-3 h-3 rounded-full bg-white shadow-xs" />
                </span>
              </span>
            </>
          )}
        </button>
      </div>

      {/* Scrollable Nav Lists */}
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-5">
        {/* Main Navigation (no EXPLORE label text) */}
        <nav className="space-y-1" aria-label="Main navigation">
          {EXPLORE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.route === '/'
                ? currentRoute === '/'
                : currentRoute === item.route || currentRoute.startsWith(`${item.route}/`);
            return (
              <button
                key={item.route}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => onNavigate(item.route)}
                className={`w-full flex items-center rounded-xl text-[13px] transition-colors ${
                  collapsed ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-2.5 py-2'
                } ${
                  isActive
                    ? 'bg-[#eef2ff] dark:bg-[#1b1e36] font-semibold text-[#4338ca] dark:text-[#c7d2fe]'
                    : 'text-ink-soft hover:bg-sunk/70 hover:text-ink'
                }`}
              >
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 ${
                    isActive ? 'text-[#4f46e5] dark:text-[#818cf8]' : 'text-muted'
                  }`}
                  strokeWidth={1.9}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* YOUR WORKSPACE */}
        <div className={collapsed ? 'pt-2 border-t border-line' : ''}>
          {!collapsed && (
            <p className="px-2.5 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
              YOUR WORKSPACE
            </p>
          )}
          <nav className="space-y-1" aria-label="Workspace navigation">
            {WORKSPACE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  title={collapsed ? item.label : undefined}
                  onClick={() => onNavigate(item.route)}
                  className={`w-full flex items-center rounded-xl text-[13px] transition-colors ${
                    collapsed ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-2.5 py-2'
                  } ${
                    isActive
                      ? 'bg-[#eef2ff] dark:bg-[#1b1e36] font-semibold text-[#4338ca] dark:text-[#c7d2fe]'
                      : 'text-ink-soft hover:bg-sunk/70 hover:text-ink'
                  }`}
                >
                  <Icon
                    className={`w-[17px] h-[17px] shrink-0 ${
                      isActive ? 'text-[#4f46e5] dark:text-[#818cf8]' : 'text-muted'
                    }`}
                    strokeWidth={1.9}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Sticky Stack: Theme Switcher */}
      <div className="mt-auto">
        {collapsed ? (
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch color theme (current: ${theme})`}
            title={`Theme: ${theme}`}
            className="w-full h-9 rounded-xl border border-line bg-surface hover:bg-sunk flex items-center justify-center text-ink transition-colors"
          >
            <ActiveThemeIcon className="w-4 h-4" strokeWidth={1.9} />
          </button>
        ) : (
          <div
            role="radiogroup"
            aria-label="Color theme"
            className="grid grid-cols-3 rounded-xl border border-line bg-surface p-0.5"
          >
            {(
              [
                { id: 'light', icon: Sun, label: 'Light theme' },
                { id: 'system', icon: Monitor, label: 'System theme' },
                { id: 'dark', icon: Moon, label: 'Dark theme' },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={opt.label}
                  onClick={() => onChangeTheme(opt.id)}
                  className={`h-8 rounded-lg flex items-center justify-center transition-colors ${
                    active
                      ? 'bg-sunk text-ink shadow-2xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
