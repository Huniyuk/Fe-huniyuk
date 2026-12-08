import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { Brand } from '@/shared/components/layout/Brand';
import { NotificationButton, SearchField } from '@/shared/components/layout/HeaderControls';
import { ProfileMenu } from '@/shared/components/layout/ProfileMenu';
import { NavAnchor } from '@/shared/components/layout/NavAnchor';
import type { HeaderUser, NavItem } from '@/shared/components/layout/layout.type';

interface HeaderProps {
  user: HeaderUser;
  navItems: NavItem[];
  portalLabel?: string;
  homeHref?: string;
  notificationCount?: number;
  onLogout?: () => void;
}

export function Header({ user, navItems, portalLabel = 'Tenant Portal', homeHref, notificationCount = 0, onLogout }: HeaderProps) {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-surface/85 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 xl:h-20 xl:px-8">
        <div className="flex min-w-0 items-center gap-5">
          <Brand subtitle={portalLabel} to={homeHref} />
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <NavAnchor
                key={item.label}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold tracking-button transition-colors hover:bg-surface-low hover:text-brand',
                  item.active ? 'bg-mint-bright/60 text-on-mint-bright' : 'text-body',
                )}
              >
                {item.label}
              </NavAnchor>
            ))}
          </nav>
        </div>

        <SearchField className="hidden w-[180px] shrink-0 xl:block" />

        <div className="flex shrink-0 items-center gap-2.5">
          <NotificationButton count={notificationCount} />
          <ProfileMenu user={user} onLogout={onLogout} />
          <button
            type="button"
            onClick={() => setOpenPath((v) => (v === pathname ? null : pathname))}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="flex size-9 items-center justify-center rounded-lg text-brand hover:bg-surface-low xl:hidden"
          >
            <Icon icon={menuOpen ? 'material-symbols:close' : 'material-symbols:menu'} className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-surface-high px-4 pt-3 pb-4 sm:px-6 xl:hidden">
          <SearchField />
          <nav aria-label="Navigasi utama" className="mt-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavAnchor
                key={item.label}
                href={item.href}
                onClick={() => setOpenPath(null)}
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'rounded-xl px-3 py-2.5 text-center text-2xs font-semibold tracking-label',
                  item.active ? 'bg-mint-bright/60 text-on-mint-bright' : 'bg-surface-mid text-body',
                )}
              >
                {item.label}
              </NavAnchor>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
