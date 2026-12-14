import React, { useState } from 'react';
import {
  Rocket,
  Award,
  LayoutGrid,
  ArrowLeftRight,
  Layers,
  GitCompare,
  CreditCard,
  Radio,
  Info,
  PlusSquare,
  FolderKanban,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { RoutePath, ThemeMode } from '../types';

interface LeftSidebarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenSearch?: () => void;
  theme?: ThemeMode;
  onChangeTheme?: (t: ThemeMode) => void;
}

const EXPLORE_ITEMS: { label: string; route: RoutePath; icon: LucideIcon }[] = [
  { label: 'Daily feed', route: '/', icon: Rocket },
  { label: 'Hall of fame', route: '/leaderboard', icon: Award },
  { label: 'AI Stacks', route: '/stacks', icon: Layers },
  { label: 'Compare tools', route: '/compare', icon: GitCompare },
  { label: 'Categories', route: '/categories', icon: LayoutGrid },
  { label: 'Alternatives', route: '/alternatives', icon: ArrowLeftRight },
  { label: 'Claude Skills', route: '/skills', icon: Sparkles },
  { label: 'Pricing', route: '/pricing', icon: CreditCard },
  { label: 'Advertise', route: '/sponsor', icon: Radio },
  { label: 'About AIRABoost', route: '/about', icon: Info },
];

const WORKSPACE_ITEMS: { label: string; route: RoutePath; icon: LucideIcon }[] = [
  { label: 'Submit launch', route: '/submit', icon: PlusSquare },
  { label: 'My launches', route: '/dashboard', icon: FolderKanban },
];

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  currentRoute,
  onNavigate,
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

  return (
    <aside
      className={`hidden lg:block shrink-0 dot-border-r select-none transition-all duration-200 ${
        collapsed ? 'w-[68px]' : 'w-64'
      }`}
    >
      <div
        className={`sticky top-0 max-h-dvh pb-5 pt-3 flex flex-col gap-4 overflow-y-auto no-scrollbar ${
          collapsed ? 'px-2.5' : 'px-4'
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
              ? 'h-9 justify-center border-[#0367FC]/30 bg-[#ebf3ff] dark:bg-[#0c1e3a] text-[#0367FC] dark:text-[#66a3ff] hover:opacity-90'
              : 'h-9 px-3 justify-between border-line bg-surface hover:bg-sunk hover:border-line-strong text-ink shadow-2xs'
          }`}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" strokeWidth={2} />
          ) : (
            <>
              <span className="flex items-center gap-2 text-[12.5px] font-medium text-ink">
                <PanelLeftClose className="w-4 h-4 text-[#0367FC] dark:text-[#66a3ff]" strokeWidth={2} />
                <span>Sidebar</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[10.5px] font-medium text-muted">On</span>
                <span className="w-7 h-4 rounded-full bg-[#0367FC] p-0.5 flex items-center justify-end transition-colors">
                  <span className="w-3 h-3 rounded-full bg-white shadow-xs" />
                </span>
              </span>
            </>
          )}
        </button>
      </div>

      {/* Scrollable Nav Lists */}
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-5">
        {/* Main Navigation */}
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
                    ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] font-semibold text-[#0367FC] dark:text-[#66a3ff]'
                    : 'text-ink-soft hover:bg-sunk/70 hover:text-ink'
                }`}
              >
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 ${
                    isActive ? 'text-[#0367FC] dark:text-[#66a3ff]' : 'text-muted'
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
                      ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] font-semibold text-[#0367FC] dark:text-[#66a3ff]'
                      : 'text-ink-soft hover:bg-sunk/70 hover:text-ink'
                  }`}
                >
                  <Icon
                    className={`w-[17px] h-[17px] shrink-0 ${
                      isActive ? 'text-[#0367FC] dark:text-[#66a3ff]' : 'text-muted'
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
      </div>
    </aside>
  );
};
