import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { CATEGORY_META, DEFAULT_CATEGORY } from '@/features/notifications/data/notifications.data';
import type { NotificationFilters as Filters, NotificationRangeFilter, NotificationStatusFilter } from '@/features/notifications/types/notification.type';

interface NotificationFiltersProps {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  counts: Record<string, number>;
  searchInput: string;
  onSearchInput: (q: string) => void;
}

const select =
  'h-11 w-full cursor-pointer appearance-none rounded-xl border border-line bg-white pr-10 pl-4 text-sm font-medium text-ink outline-none focus:border-brand focus:ring-3 focus:ring-brand/15';

const RANGE_OPTIONS: { value: NotificationRangeFilter; label: string }[] = [
  { value: 'semua', label: 'Waktu: Semua' },
  { value: 'hari_ini', label: 'Waktu: Hari Ini' },
  { value: '7_hari', label: 'Waktu: 7 Hari Terakhir' },
  { value: '30_hari', label: 'Waktu: 30 Hari Terakhir' },
];

const STATUS_OPTIONS: { value: NotificationStatusFilter; label: string }[] = [
  { value: 'semua', label: 'Status: Semua Notifikasi' },
  { value: 'belum_dibaca', label: 'Status: Belum Dibaca' },
  { value: 'sudah_dibaca', label: 'Status: Sudah Dibaca' },
];

export function NotificationFilters({ filters, onChange, counts, searchInput, onSearchInput }: NotificationFiltersProps) {
  const keys = Object.keys(counts).filter((k) => k !== 'semua');
  const chips = [{ key: 'semua', label: 'Semua' }, ...keys.map((k) => ({ key: k, label: (CATEGORY_META[k] ?? DEFAULT_CATEGORY).label }))];

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line/50 bg-white p-4 sm:p-5">
      <div role="group" aria-label="Kategori notifikasi" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {chips.map((c) => {
          const active = filters.kategori === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ kategori: c.key })}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition',
                active ? 'bg-brand text-white' : 'bg-surface-low text-body hover:bg-surface-mid',
              )}
            >
              {c.label}
              <span className={cn('rounded-full px-1.5 text-2xs font-bold', active ? 'bg-white/20' : 'bg-white text-brand')}>{counts[c.key] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative">
          <label htmlFor="notif-search" className="sr-only">
            Cari notifikasi
          </label>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-3 left-3.5 size-5 text-muted" aria-hidden="true" />
          <input
            id="notif-search"
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInput(e.target.value)}
            placeholder="Cari riwayat notifikasi, no. tiket, atau tagihan..."
            className="h-11 w-full rounded-xl border border-line bg-white pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-brand focus:ring-3 focus:ring-brand/15"
          />
        </div>
        <div className="relative">
          <label htmlFor="notif-time" className="sr-only">
            Rentang waktu
          </label>
          <select id="notif-time" value={filters.rentang} onChange={(e) => onChange({ rentang: e.target.value as NotificationRangeFilter })} className={select}>
            {RANGE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-3 right-3.5 size-5 text-muted" aria-hidden="true" />
        </div>
        <div className="relative">
          <label htmlFor="notif-status" className="sr-only">
            Status notifikasi
          </label>
          <select id="notif-status" value={filters.status} onChange={(e) => onChange({ status: e.target.value as NotificationStatusFilter })} className={select}>
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-3 right-3.5 size-5 text-muted" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
