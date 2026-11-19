import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { CATEGORY_META, FILTER_CATEGORIES, type NotificationCategory } from '@/features/notifications/data/notifications.data';

export type CategoryFilter = NotificationCategory | 'all';
export type StatusFilter = 'all' | 'unread' | 'read';

interface NotificationFiltersProps {
  category: CategoryFilter;
  onCategory: (c: CategoryFilter) => void;
  counts: Record<CategoryFilter, number>;
  query: string;
  onQuery: (q: string) => void;
  status: StatusFilter;
  onStatus: (s: StatusFilter) => void;
}

const select =
  'h-11 w-full cursor-pointer appearance-none rounded-xl border border-line bg-white pr-10 pl-4 text-sm font-medium text-ink outline-none focus:border-brand focus:ring-3 focus:ring-brand/15';

export function NotificationFilters({ category, onCategory, counts, query, onQuery, status, onStatus }: NotificationFiltersProps) {
  const chips: { key: CategoryFilter; label: string }[] = [{ key: 'all', label: 'Semua' }, ...FILTER_CATEGORIES.map((c) => ({ key: c, label: CATEGORY_META[c].label }))];

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line/50 bg-white p-4 sm:p-5">
      <div role="group" aria-label="Kategori notifikasi" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {chips.map((c) => {
          const active = category === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => onCategory(c.key)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition',
                active ? 'bg-brand text-white' : 'bg-surface-low text-body hover:bg-surface-mid',
              )}
            >
              {c.label}
              <span className={cn('rounded-full px-1.5 text-2xs font-bold', active ? 'bg-white/20' : 'bg-white text-brand')}>{counts[c.key]}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative">
          <label htmlFor="notif-search" className="sr-only">Cari notifikasi</label>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-3 left-3.5 size-5 text-muted" aria-hidden="true" />
          <input
            id="notif-search"
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Cari riwayat notifikasi, no. tiket, atau tagihan..."
            className="h-11 w-full rounded-xl border border-line bg-white pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-brand focus:ring-3 focus:ring-brand/15"
          />
        </div>
        <div className="relative">
          <label htmlFor="notif-time" className="sr-only">Rentang waktu</label>
          <select id="notif-time" defaultValue="30" className={select}>
            <option value="7">Waktu: 7 Hari Terakhir</option>
            <option value="30">Waktu: 30 Hari Terakhir</option>
            <option value="90">Waktu: 3 Bulan Terakhir</option>
          </select>
          <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-3 right-3.5 size-5 text-muted" aria-hidden="true" />
        </div>
        <div className="relative">
          <label htmlFor="notif-status" className="sr-only">Status notifikasi</label>
          <select id="notif-status" value={status} onChange={(e) => onStatus(e.target.value as StatusFilter)} className={select}>
            <option value="all">Status: Semua Notifikasi</option>
            <option value="unread">Status: Belum Dibaca</option>
            <option value="read">Status: Sudah Dibaca</option>
          </select>
          <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-3 right-3.5 size-5 text-muted" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
