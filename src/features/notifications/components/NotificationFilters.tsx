import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { FilterButton } from '@/shared/components/ui/FilterButton';
import { NotificationFilterModal } from '@/features/notifications/components/NotificationFilterModal';
import { CATEGORY_META, DEFAULT_CATEGORY } from '@/features/notifications/data/notifications.data';
import type { NotificationFilters as Filters } from '@/features/notifications/types/notification.type';

interface NotificationFiltersProps {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  counts: Record<string, number>;
  searchInput: string;
  onSearchInput: (q: string) => void;
}

export function NotificationFilters({ filters, onChange, counts, searchInput, onSearchInput }: NotificationFiltersProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const activeFilterCount = (filters.rentang !== 'semua' ? 1 : 0) + (filters.status !== 'semua' ? 1 : 0);
  const keys = Object.keys(counts).filter((k) => k !== 'semua');
  const chips = [{ key: 'semua', label: 'Semua' }, ...keys.map((k) => ({ key: k, label: (CATEGORY_META[k] ?? DEFAULT_CATEGORY).label }))];

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line/50 bg-white p-4 sm:p-5">
      <div role="group" aria-label="Kategori notifikasi" className="flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = filters.kategori === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ kategori: c.key })}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm',
                active ? 'bg-brand text-white' : 'bg-surface-low text-body hover:bg-surface-mid',
              )}
            >
              {c.label}
              <span className={cn('rounded-full px-1.5 text-2xs font-bold', active ? 'bg-white/20' : 'bg-white text-brand')}>{counts[c.key] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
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
        <FilterButton onClick={() => setFilterOpen(true)} activeCount={activeFilterCount} className="h-11 md:min-w-[130px]" />
      </div>

      <NotificationFilterModal
        key={filterOpen ? 'open' : 'closed'}
        open={filterOpen}
        rentang={filters.rentang}
        status={filters.status}
        onClose={() => setFilterOpen(false)}
        onApply={(next) => onChange(next)}
      />
    </div>
  );
}
