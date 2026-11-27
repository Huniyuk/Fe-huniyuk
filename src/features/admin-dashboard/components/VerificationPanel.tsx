import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import type { AdminDashboardSummaryApi } from '@/features/admin-dashboard/types/admin-api.type';

const ROWS = [
  { key: 'pending', label: 'Menunggu Verifikasi', dot: 'bg-amber-500' },
  { key: 'revisi', label: 'Perlu Revisi', dot: 'bg-sage' },
  { key: 'ditolak', label: 'Ditolak', dot: 'bg-danger' },
  { key: 'terverifikasi', label: 'Terverifikasi', dot: 'bg-brand-green' },
] as const;

const n = new Intl.NumberFormat('id-ID');

export function VerificationPanel({ summary, loading }: { summary: AdminDashboardSummaryApi | null; loading: boolean }) {
  const p = summary?.permintaan_kemitraan;
  const breakdown = p?.status_breakdown ?? {};
  const urgent = p?.perlu_review_cepat ?? 0;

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
            <span className="text-sm font-bold text-ink">{loading ? '…' : n.format(breakdown[r.key] ?? 0)}</span>
          </li>
        ))}
      </ul>

      <p className="text-2xs text-body">
        {loading ? 'Memuat data kemitraan…' : `${n.format(p?.total_kost ?? 0)} kos terdaftar. ${p?.keterangan ?? ''}`.trim()}
      </p>

      <Link to={PATHS.adminKos} className="flex items-center justify-center gap-2 rounded-lg bg-surface-mid py-2.5 text-xs font-medium text-ink transition hover:bg-surface-high">
        <Icon icon="material-symbols:domain-verification-outline" className="size-4" aria-hidden="true" />
        Buka Antrean Verifikasi Kos
      </Link>
    </AdminPanel>
  );
}
