import React from 'react';
import { Rocket, LayoutGrid, ArrowLeftRight, PlusSquare, Radio } from 'lucide-react';
import { RoutePath } from '../types';

interface MobileNavProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentRoute, onNavigate }) => {
  const items: { label: string; route: RoutePath; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Weeks', route: '/', icon: Rocket },
    { label: 'Categories', route: '/categories', icon: LayoutGrid },
    { label: 'Alternatives', route: '/alternatives', icon: ArrowLeftRight },
    { label: 'Submit', route: '/submit', icon: PlusSquare },
    { label: 'Advertise', route: '/sponsor', icon: Radio },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[var(--color-glass-strong)] backdrop-blur-md border-t border-line grid grid-cols-5 px-2"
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
            className={`flex flex-col items-center justify-center gap-0.5 text-[10.5px] ${
              active ? 'text-[#0367FC] dark:text-[#66a3ff] font-semibold' : 'text-muted'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
