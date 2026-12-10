import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useSpring, animated } from '@react-spring/web';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { ROLES } from '@/shared/types/role.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { NavAnchor } from '@/shared/components/layout/NavAnchor';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { NavLink } from '@/features/landing/types/landing.type';

const pill = 'rounded-full px-4 py-2 text-sm font-semibold tracking-button transition-colors';

const ROLE_CONFIG: Record<string, { label: string; path: string }> = {
  [ROLES.USER]: { label: 'Penghuni', path: PATHS.tenant },
  [ROLES.OWNER]: { label: 'Owner', path: PATHS.owner },
  [ROLES.ADMIN]: { label: 'Admin', path: PATHS.admin },
};

export function LandingHeader({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [bursting, setBursting] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const burstTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { pathname, hash } = useLocation();
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);

  const isLoggedIn = Boolean(token || user);
  const roleNav = user?.role ? ROLE_CONFIG[user.role] : undefined;

  const ctaLabel = isLoggedIn ? (roleNav?.label ?? 'Dashboard') : 'Masuk / Daftar';
  const ctaPath = isLoggedIn ? (roleNav?.path ?? PATHS.tenant) : PATHS.login;
  const advertisePath = isLoggedIn && user?.role === ROLES.OWNER ? PATHS.ownerPropertyCreate : PATHS.register;

  const isActive = useCallback(
    (l: NavLink) => {
      if (l.href.includes('#')) {
        const targetHash = l.href.slice(l.href.indexOf('#'));
        const targetPath = l.href.split('#')[0] || '/';
        return pathname === targetPath && hash === targetHash;
      }
      if (l.href === '/') {
        const hasActiveHash = links.some((item) => item.href.includes('#') && item.href.endsWith(hash) && hash !== '');
        return pathname === '/' && !hasActiveHash;
      }
      return pathname === l.href || pathname.startsWith(`${l.href}/`);
    },
    [links, pathname, hash],
  );

  const activeIndex = links.findIndex((l) => isActive(l));
  const targetIndex = hoveredIdx !== null ? hoveredIdx : activeIndex;

  // Spring untuk posisi X & lebar kapsul sliding pill
  const [pillSpring, api] = useSpring(() => ({
    x: 0,
    width: 0,
    opacity: 0,
    config: { tension: 350, friction: 28 },
  }));

  // Spring untuk efek percikan titik-titik halus saat berpindah menu
  const burstSpring = useSpring({
    opacity: bursting ? 1 : 0,
    scale: bursting ? 1.35 : 0.65,
    config: { tension: 320, friction: 20 },
  });

  const syncPillPosition = useCallback(() => {
    const navEl = navRef.current;
    const targetEl = targetIndex >= 0 ? itemRefs.current[targetIndex] : null;

    if (!navEl || !targetEl) {
      api.start({ opacity: 0 });
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    api.start({
      x: targetRect.left - navRect.left,
      width: targetRect.width,
      opacity: 1,
    });
  }, [targetIndex, api]);

  useLayoutEffect(() => {
    syncPillPosition();
  }, [syncPillPosition, links]);

  useEffect(() => {
    window.addEventListener('resize', syncPillPosition);
    return () => window.removeEventListener('resize', syncPillPosition);
  }, [syncPillPosition]);

  const triggerBurst = () => {
    if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    setBursting(true);
    burstTimerRef.current = setTimeout(() => setBursting(false), 260);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/85 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-12">
        <Link to={PATHS.home} className="flex items-center gap-3">
          <img src="/images/huniyuk-logo.webp" alt="" className="size-8 object-cover" />
          <span className="text-2xl leading-8 font-semibold tracking-[-0.025em] text-brand">HuniYuk</span>
        </Link>

        {/* Desktop Nav dengan Sliding Pill + Micro Particles */}
        <nav
          ref={navRef}
          onMouseLeave={() => setHoveredIdx(null)}
          aria-label="Navigasi utama"
          className="relative hidden items-center gap-1 lg:flex"
        >
          <animated.div
            aria-hidden="true"
            style={{
              transform: pillSpring.x.to((x) => `translate3d(${x}px, 0, 0)`),
              width: pillSpring.width,
              opacity: pillSpring.opacity,
            }}
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-brand-light shadow-[0_4px_12px_rgba(0,104,95,0.2)]"
          >
            {/* Percikan titik halus di sudut kapsul */}
            <animated.span
              style={{
                opacity: burstSpring.opacity,
                transform: burstSpring.scale.to((s) => `scale(${s})`),
              }}
              className="absolute -top-1.5 right-1.5 flex items-center gap-1"
            >
              <span className="size-1.5 rounded-full bg-brand-light" />
              <span className="mt-1.5 size-1 rounded-full bg-aqua" />
            </animated.span>
          </animated.div>

          {links.map((l, idx) => {
            const highlighted = idx === targetIndex;

            return (
              <NavAnchor
                key={l.label}
                ref={(el: HTMLAnchorElement | null) => {
                  itemRefs.current[idx] = el;
                }}
                href={l.href}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  triggerBurst();
                }}
                onClick={triggerBurst}
                aria-current={isActive(l) ? 'page' : undefined}
                className={cn(
                  pill,
                  'relative z-10',
                  highlighted ? 'text-on-brand-light' : 'text-body hover:text-brand',
                )}
              >
                {l.label}
              </NavAnchor>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link to={advertisePath} className={cn(pill, 'hidden bg-aqua/20 py-2.5 text-brand hover:bg-aqua/35 sm:inline-flex')}>
            Pasang Iklan Kos
          </Link>
          <Link
            to={ctaPath}
            className={cn(pill, 'hidden bg-brand px-5 py-2.5 text-white shadow-[0_4px_7px_rgba(0,104,95,0.2)] hover:brightness-110 sm:inline-flex')}
          >
            {ctaLabel}
          </Link>
          <Link
            to={ctaPath}
            aria-label="Akun"
            className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-brand text-white"
          >
            <SafeImage
              src={user?.avatarUrl}
              alt={user?.name || 'Akun'}
              className="size-full object-cover"
              fallback={<Icon icon="material-symbols:person" className="size-4" aria-hidden="true" />}
            />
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
          <Link to={advertisePath} onClick={() => setOpen(false)} className={cn(pill, 'bg-aqua/20 text-center text-brand')}>
            Pasang Iklan Kos
          </Link>
          <Link to={ctaPath} onClick={() => setOpen(false)} className={cn(pill, 'bg-brand text-center text-white')}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
