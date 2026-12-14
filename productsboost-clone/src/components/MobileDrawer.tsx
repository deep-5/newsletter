import React from 'react';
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
  X,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { RoutePath } from '../types';
import { AiraBoostLogo } from './Icons';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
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
  { label: 'My launches & saved', route: '/dashboard', icon: FolderKanban },
];

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  open,
  onClose,
  currentRoute,
  onNavigate,
}) => {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const go = (route: RoutePath) => {
    onClose();
    onNavigate(route);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="lg:hidden fixed inset-0 z-[100] flex bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-72 max-w-[82vw] h-full bg-surface border-r border-line p-4 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-line">
            <div className="flex items-center gap-2">
              <AiraBoostLogo size={28} />
              <span className="tracking-[-0.03em] text-[17px] leading-none font-extrabold flex items-center">
                <span className="text-ink">AIRA</span>
                <span className="text-[#0367FC]">Boost</span>
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1">
            {EXPLORE_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.route === '/'
                  ? currentRoute === '/'
                  : currentRoute === item.route || currentRoute.startsWith(`${item.route}/`);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => go(item.route)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition-colors ${
                    active
                      ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] font-semibold text-[#0367FC] dark:text-[#66a3ff]'
                      : 'text-ink-soft hover:bg-sunk/60'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#0367FC] dark:text-[#66a3ff]' : 'text-muted'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div>
            <p className="px-2 mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-faint">
              YOUR WORKSPACE
            </p>
            <nav className="space-y-1">
              {WORKSPACE_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => go(item.route)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition-colors ${
                      active
                        ? 'bg-[#ebf3ff] dark:bg-[#0c1e3a] font-semibold text-[#0367FC] dark:text-[#66a3ff]'
                        : 'text-ink-soft hover:bg-sunk/60'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#0367FC] dark:text-[#66a3ff]' : 'text-muted'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};
