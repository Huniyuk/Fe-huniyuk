import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { buildUserBreakdown } from '@/features/admin-dashboard/api/admin.mapper';
import { useUserCounts, useUserSearch } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import type { UserBreakdown } from '@/features/admin-dashboard/types/admin-dashboard.type';

const TONE: Record<UserBreakdown['tone'], { row: string; dot: string; label: string; note: string }> = {
  green: { row: 'bg-surface-low', dot: 'bg-brand-green', label: 'text-ink', note: 'text-brand-green' },
  brand: { row: 'bg-surface-low', dot: 'bg-brand', label: 'text-ink', note: 'text-brand' },
  danger: { row: 'bg-surface-low', dot: 'bg-sage', label: 'text-ink', note: 'text-sage' },
};

const ROLE_LABEL: Record<string, string> = { penghuni_kos: 'Penghuni', owner_kos: 'Pemilik Kos', admin: 'Admin' };

export function AccountPanel() {
  const counts = useUserCounts();
  const search = useUserSearch();
  const breakdown = buildUserBreakdown(counts.data ?? null);
  const results = search.query.data ?? [];

  return (
    <AdminPanel id="akun">
      <PanelHeader id="akun-title" icon="material-symbols:manage-accounts-outline" title="Kelola Akun & Pengguna" />

      {counts.isError ? (
        <p className="rounded-lg bg-danger-soft/40 px-3 py-2 text-2xs text-danger-ink">{getErrorMessage(counts.error)}</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {breakdown.map((u) => {
            const t = TONE[u.tone];
            return (
              <li key={u.label} className={cn('flex items-center justify-between gap-3 rounded-lg px-3 py-2', t.row)}>
                <span className={cn('flex items-center gap-2.5 text-sm font-semibold', t.label)}>
                  <span className={cn('size-2 rounded-full', t.dot)} aria-hidden="true" />
                  {u.label}
                </span>
                <span className="flex flex-col items-end">
                  <span className="text-sm font-bold text-ink">{u.value}</span>
                  <span className={cn('text-2xs font-medium', t.note)}>{u.note}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium tracking-label text-body">Pencarian Cepat Akun</span>
        <span className="relative">
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={search.input}
            onChange={(e) => search.setInput(e.target.value)}
            placeholder="Cari email, no WhatsApp, nama..."
            className="w-full rounded-lg bg-surface-low py-2.5 pr-3 pl-10 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </span>
      </label>

      {search.term.length >= 2 && (
        <div aria-live="polite" className={cn('flex flex-col gap-1.5', search.query.isFetching && 'opacity-60')}>
          {search.query.isError ? (
            <p className="text-2xs text-danger">{getErrorMessage(search.query.error)}</p>
          ) : results.length === 0 && !search.query.isPending ? (
            <p className="rounded-lg bg-surface-low px-3 py-2 text-2xs text-muted">Tidak ada akun yang cocok.</p>
          ) : (
            results.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-3 rounded-lg bg-surface-low px-3 py-2">
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-semibold text-ink">{u.name}</span>
                  <span className="truncate text-2xs text-muted">{[u.email, u.phone_number].filter(Boolean).join(' • ')}</span>
                </span>
                <span className="shrink-0 rounded-full bg-surface-high px-2 py-0.5 text-2xs font-semibold text-body">{ROLE_LABEL[u.role ?? ''] ?? u.role ?? '-'}</span>
              </div>
            ))
          )}
        </div>
      )}
    </AdminPanel>
  );
}
