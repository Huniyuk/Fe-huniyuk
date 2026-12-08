import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import type { AdminSummary } from '@/features/admin-dashboard/types/admin-dashboard.type';

const ROWS = [
  { key: 'pending', label: 'Menunggu Verifikasi', dot: 'bg-amber-500' },
  { key: 'revision', label: 'Perlu Revisi', dot: 'bg-sage' },
  { key: 'rejected', label: 'Ditolak', dot: 'bg-danger' },
  { key: 'verified', label: 'Terverifikasi', dot: 'bg-brand-green' },
] as const;

const n = new Intl.NumberFormat('id-ID');

export function VerificationPanel({
  summary,
  loading,
  error,
  fallbackKos,
}: {
  summary: AdminSummary | null;
  loading: boolean;
  error?: unknown;
  fallbackKos?: AdminSummary['kos'] | null;
}) {
  const rawK = summary?.kos;
  const k = rawK && (rawK.total > 0 || !fallbackKos) ? rawK : fallbackKos ?? rawK;
  const urgent = k?.pending ?? 0;

  return (
    <AdminPanel id="verifikasi">
      <PanelHeader
        id="verifikasi-title"
        icon="material-symbols:fact-check-outline"
        title="Status Verifikasi Kos"
        action={
          <span
            className={cn('mt-1.5 block size-2.5 rounded-full', urgent ? 'bg-danger' : 'bg-brand-green')}
            role="img"
            aria-label={urgent ? `${urgent} kos perlu direview` : 'Tidak ada antrean review'}
          />
        }
      />

      <ul className="flex flex-col gap-1 rounded-lg bg-surface-low p-2">
        {ROWS.map((r) => (
          <li key={r.key} className="flex items-center justify-between gap-3 px-1.5 py-1.5">
            <span className="flex items-center gap-2.5 text-sm text-ink">
              <span className={cn('size-2 rounded-full', r.dot)} aria-hidden="true" />
              {r.label}
            </span>
            <span className="text-sm font-bold text-ink">{loading ? '…' : n.format(k?.[r.key] ?? 0)}</span>
          </li>
        ))}
      </ul>

      <p className="text-2xs text-body">
        {loading
          ? 'Memuat data kemitraan…'
          : error && !fallbackKos
            ? 'Gagal memuat data kemitraan.'
            : `${n.format(k?.total ?? 0)} kos terdaftar${k?.rooms != null ? ` • ${n.format(k.roomsAvailable ?? 0)} dari ${n.format(k.rooms)} kamar tersedia` : ''}.`}
      </p>

      <Link to={PATHS.adminKos} className="flex items-center justify-center gap-2 rounded-lg bg-surface-mid py-2.5 text-xs font-medium text-ink transition hover:bg-surface-high">
        <Icon icon="material-symbols:domain-verification-outline" className="size-4" aria-hidden="true" />
        Buka Antrean Verifikasi Kos
      </Link>
    </AdminPanel>
  );
}
