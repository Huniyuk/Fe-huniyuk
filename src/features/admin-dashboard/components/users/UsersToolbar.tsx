import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { UserFilterModal } from '@/features/admin-dashboard/components/filters/UserFilterModal';
import type { AdminUserFilters, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';

const ROLE_OPTIONS: { key: UserRoleKey; tab: string }[] = [
  { key: 'semua', tab: 'Semua Akun' },
  { key: 'penyewa', tab: 'Penyewa' },
  { key: 'pemilik', tab: 'Pemilik Kos / Mitra' },
  { key: 'calon_pemilik', tab: 'Mitra Baru Onboarding' },
  { key: 'admin', tab: 'Tim Admin & Operator' },
];

interface UsersToolbarProps {
  filters: AdminUserFilters;
  counts: Record<UserRoleKey, number>;
  onChange: <K extends keyof AdminUserFilters>(key: K, value: AdminUserFilters[K]) => void;
  onApplyModalFilters?: (next: Pick<AdminUserFilters, 'roleSelect' | 'timeRange' | 'joinedDate'>) => void;
}

export function UsersToolbar({ filters, counts, onChange, onApplyModalFilters }: UsersToolbarProps) {
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  const activeRole = filters.tab !== 'semua' ? filters.tab : filters.roleSelect;
  const activeFilterCount =
    (activeRole !== 'semua' ? 1 : 0) + (filters.timeRange !== 'all' || Boolean(filters.joinedDate) ? 1 : 0);

  const handleApplyModal = (next: Pick<AdminUserFilters, 'roleSelect' | 'timeRange' | 'joinedDate'>) => {
    if (onApplyModalFilters) {
      onApplyModalFilters(next);
      return;
    }
    onChange('roleSelect', next.roleSelect);
    onChange('timeRange', next.joinedDate ? 'all' : next.timeRange);
    onChange('joinedDate', next.joinedDate);
  };

  return (
    <>
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Cari pengguna</span>
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => onChange('query', e.target.value)}
              placeholder="Cari email, no WhatsApp, nama, atau ID Pengguna..."
              className="w-full rounded-xl border border-line bg-surface-mid/50 py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => onChange('query', '')}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink"
              >
                <Icon icon="material-symbols:close" className="size-4" aria-hidden="true" />
              </button>
            )}
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFilterModalOpen(true)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition',
                activeFilterCount > 0
                  ? 'border-brand bg-brand/10 text-brand'
                  : 'border-line bg-surface-mid/40 text-ink hover:border-brand hover:bg-white',
              )}
            >
              <Icon icon="material-symbols:tune" className="size-4 text-brand" aria-hidden="true" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {ROLE_OPTIONS.map((r) => (
            <button
              key={r.key}
              type="button"
              aria-pressed={filters.tab === r.key}
              onClick={() => onChange('tab', r.key)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                filters.tab === r.key
                  ? 'bg-brand text-white shadow-xs'
                  : 'bg-surface-mid/70 text-body hover:bg-surface-mid',
              )}
            >
              {r.tab} ({counts[r.key].toLocaleString('id-ID')})
            </button>
          ))}
        </div>
      </section>

      <UserFilterModal
        key={filterModalOpen ? 'open' : 'closed'}
        open={filterModalOpen}
        filters={filters}
        onClose={() => setFilterModalOpen(false)}
        onApply={handleApplyModal}
      />
    </>
  );
}