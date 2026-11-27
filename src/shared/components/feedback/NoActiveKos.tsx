import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';

const DEFAULT_MESSAGE = 'Anda belum menempati kos aktif. Fitur ini terbuka setelah reservasi Anda disetujui pemilik kos.';

export function NoActiveKos({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brand/10 text-brand">
        <Icon icon="material-symbols:home-work-outline" className="size-8" aria-hidden="true" />
      </span>
      <p className="font-semibold text-ink">Belum ada kos aktif</p>
      <p className="max-w-md text-sm text-muted">{message || DEFAULT_MESSAGE}</p>
      <Link to={PATHS.home} className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand/90">
        Cari Kos Sekarang
      </Link>
    </div>
  );
}
