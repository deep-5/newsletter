import React from 'react';
import { ArrowLeftRight, LayoutGrid, LucideIcon, PlusCircle, Rocket, Sparkles } from 'lucide-react';
import { RoutePath } from '../types';

interface MobileNavProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentRoute, onNavigate }) => {
  const items: {
    label: string;
    route: RoutePath;
    icon: LucideIcon;
  }[] = [
    { label: 'Daily', route: '/', icon: Rocket },
    { label: 'Categories', route: '/categories', icon: LayoutGrid },
    { label: 'Alternatives', route: '/alternatives', icon: ArrowLeftRight },
    { label: 'Submit', route: '/submit', icon: PlusCircle },
    { label: 'About', route: '/about', icon: Sparkles },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-2.5 inset-x-3 z-40 h-[62px] rounded-2xl border border-line/90 bg-surface/95 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.75)] grid grid-cols-5 px-1.5 items-center"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active =
          item.route === '/'
            ? currentRoute === '/'
            : currentRoute === item.route || currentRoute.startsWith(`${item.route}/`);
        return (
          <button
            key={item.route}
            type="button"
            onClick={() => onNavigate(item.route)}
            aria-current={active ? 'page' : undefined}
            className="flex flex-col items-center justify-center gap-1 py-1 group transition-transform active:scale-95"
          >
            <span
              className={`relative w-10 h-7 rounded-xl flex items-center justify-center transition-all ${
                active
                  ? 'bg-[#0367FC] text-white shadow-[0_4px_12px_-2px_rgba(3,103,252,0.55)]'
                  : 'bg-sunk/85 border border-line/70 text-ink-soft group-hover:border-[#0367FC]/40 group-hover:text-ink'
              }`}
            >
              <Icon className="w-[16px] h-[16px]" strokeWidth={active ? 2.2 : 1.9} />
              {active && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#D2F801] ring-2 ring-surface" />
              )}
            </span>
            <span
              className={`text-[10px] leading-none tracking-tight ${
                active ? 'font-bold text-ink' : 'font-medium text-muted'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
