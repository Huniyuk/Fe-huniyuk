import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { initialsOf } from '@/shared/utils/initials';

const MENU_LINKS = [
  { to: PATHS.profile, label: 'Profil Saya', icon: 'material-symbols:person-outline' },
  { to: PATHS.changePassword, label: 'Ubah Kata Sandi', icon: 'material-symbols:lock-reset' },
  { to: PATHS.notifications, label: 'Notifikasi', icon: 'material-symbols:notifications-outline' },
];

function Avatar({ user, className }: { user: HeaderUser; className?: string }) {
  const initials = initialsOf(user.fullName || user.firstName || '?');

  return (
    <SafeImage
      src={user.avatarUrl}
      alt={user.firstName || 'Foto profil'}
      className={cn('rounded-full object-cover', className)}
      fallback={
        <span className={cn('flex items-center justify-center rounded-full bg-aqua text-[10px] font-bold text-brand', className)}>
          {initials}
        </span>
      }
    />
  );
}

interface ProfileMenuProps {
  user: HeaderUser;
  onLogout?: () => void;
}

export function ProfileMenu({ user, onLogout }: ProfileMenuProps) {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && e.target instanceof Node && !ref.current.contains(e.target)) setOpenPath(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpenPath((v) => (v === pathname ? null : pathname))}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Menu akun ${user.firstName}`}
        className="flex items-center rounded-full xl:h-[35px] xl:w-[190px] xl:justify-between xl:rounded-[14px] xl:border xl:border-line xl:bg-chip xl:px-4"
      >
        <Avatar user={user} className="size-8 xl:size-[22px]" />
        <span className="hidden w-[106px] items-center gap-1.5 text-left xl:flex">
          <span className="truncate text-lg leading-normal font-medium tracking-[-0.01em] text-black">{user.firstName}</span>
          {user.roleBadge && (
            <span className="shrink-0 rounded-[3px] bg-aqua px-1 py-px text-[7.5px] leading-[9.5px] font-bold tracking-[0.02em] text-[#00201d] uppercase">
              {user.roleBadge}
            </span>
          )}
        </span>
        <Icon
          icon="mingcute:down-line"
          className={cn('hidden size-5 text-subtle transition-transform xl:block', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 z-10 mt-2 w-48 overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/5"
        >
          {MENU_LINKS.map((m) => (
            <Link
              key={m.to}
              role="menuitem"
              to={m.to}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-body hover:bg-surface-low"
            >
              <Icon icon={m.icon} className="size-5" aria-hidden="true" />
              {m.label}
            </Link>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpenPath(null);
              onLogout?.();
            }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-danger hover:bg-danger-soft/50"
          >
            <Icon icon="material-symbols:logout" className="size-5" aria-hidden="true" />
            Keluar
          </button>
        </div>
      )}
    </div>
  );
}