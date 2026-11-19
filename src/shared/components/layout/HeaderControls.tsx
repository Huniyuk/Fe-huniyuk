import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';

export function SearchField({ className }: { className?: string }) {
  return (
    <label className={cn('relative block', className)}>
      <span className="sr-only">Cari tagihan atau tiket</span>
      <Icon
        icon="material-symbols:search"
        className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder="Cari tagihan, tiket..."
        className="w-full rounded-xl bg-white py-[9px] pr-4 pl-10 text-sm text-ink shadow-[0_1px_4px_rgba(0,0,0,0.03)] outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
      />
    </label>
  );
}

export function NotificationButton({ count }: { count: number }) {
  return (
    <Link
      to={PATHS.notifications}
      className="relative flex size-9 items-center justify-center rounded-full text-subtle hover:bg-surface-low xl:size-auto xl:hover:bg-transparent"
      aria-label={`Notifikasi (${count} belum dibaca)`}
    >
      <Icon icon="mingcute:notification-fill" className="size-6" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute top-0.5 left-[18px] flex size-4 items-center justify-center rounded-full bg-alert text-[10px] leading-none font-extrabold text-white shadow-[0_4px_4px_rgba(230,57,70,0.2)] xl:-top-0.5 xl:left-2.5">
          {count}
        </span>
      )}
    </Link>
  );
}
