import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { NavAnchor } from '@/shared/components/layout/NavAnchor';
import type { NavLink } from '@/features/landing/types/landing.type';

const pill = 'rounded-full px-4 py-2 text-sm font-semibold tracking-button transition-colors';

export function LandingHeader({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Link aktif bila path-nya sama dengan halaman saat ini.
  const isActive = (l: NavLink) => pathname === l.href;

  return (
    <header className="sticky top-0 z-40 bg-surface/85 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-12">
        <Link to={PATHS.home} className="flex items-center gap-3">
          <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
          <span className="text-2xl leading-8 font-semibold tracking-[-0.025em] text-brand">HuniYuk</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavAnchor
              key={l.label}
              href={l.href}
              aria-current={isActive(l) ? 'page' : undefined}
              className={cn(pill, isActive(l) ? 'bg-brand-light text-on-brand-light' : 'text-body hover:bg-surface-low hover:text-brand')}
            >
              {l.label}
            </NavAnchor>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#" className={cn(pill, 'hidden bg-aqua/20 py-2.5 text-brand hover:bg-aqua/35 sm:inline-flex')}>
            Pasang Iklan Kos
          </a>
          <Link
            to={PATHS.login}
            className={cn(pill, 'hidden bg-brand px-5 py-2.5 text-white shadow-[0_4px_7px_rgba(0,104,95,0.2)] hover:brightness-110 sm:inline-flex')}
          >
            Masuk / Daftar
          </Link>
          <Link to={PATHS.login} aria-label="Akun" className="flex size-8 items-center justify-center rounded-full bg-brand text-white">
            <Icon icon="material-symbols:person" className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="flex size-9 items-center justify-center rounded-lg text-brand hover:bg-surface-low lg:hidden"
          >
            <Icon icon={open ? 'material-symbols:close' : 'material-symbols:menu'} className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="landing-menu" hidden={!open} className="border-t border-surface-high px-4 pt-3 pb-4 sm:px-6 lg:hidden">
        <nav aria-label="Navigasi utama" className="flex flex-col gap-1">
          {links.map((l) => (
            <NavAnchor
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(pill, isActive(l) ? 'bg-brand-light text-on-brand-light' : 'text-body hover:bg-surface-low')}
            >
              {l.label}
            </NavAnchor>
          ))}
        </nav>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
          <a href="#" className={cn(pill, 'bg-aqua/20 text-center text-brand')}>
            Pasang Iklan Kos
          </a>
          <Link to={PATHS.login} className={cn(pill, 'bg-brand text-center text-white')}>
            Masuk / Daftar
          </Link>
        </div>
      </div>
    </header>
  );
}
