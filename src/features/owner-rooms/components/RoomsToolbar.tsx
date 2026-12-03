import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { FilterButton } from '@/shared/components/ui/FilterButton';
import { DEFAULT_ROOM_SORT, RoomsFilterModal } from '@/features/owner-rooms/components/RoomsFilterModal';
import type { RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

const chip = 'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition';

interface RoomsToolbarProps {
  total: number;
  floors: string[];
  floorCount: (f: string) => number;
  floor: string;
  onFloor: (f: string) => void;
  search: string;
  onSearch: (v: string) => void;
  sort: RoomSort;
  onSort: (s: RoomSort) => void;
  status: RoomStatusFilter;
  onStatus: (s: RoomStatusFilter) => void;
  counts: Record<RoomStatusFilter, number>;
}

export function RoomsToolbar(p: RoomsToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const activeFilterCount = (p.status !== 'semua' ? 1 : 0) + (p.sort !== DEFAULT_ROOM_SORT ? 1 : 0);

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5">
      <div role="tablist" aria-label="Filter lantai" className="flex gap-2 overflow-x-auto pb-1">
        {['', ...p.floors].map((f) => (
          <button key={f} type="button" role="tab" aria-selected={p.floor === f} onClick={() => p.onFloor(f)} className={cn(chip, p.floor === f ? 'bg-brand text-white' : 'bg-surface-low text-body hover:bg-surface-mid')}>
            {f ? `Lantai ${f} (${p.floorCount(f)})` : `Semua Lantai (${p.total})`}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Cari kamar</span>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={p.search}
            onChange={(e) => p.onSearch(e.target.value)}
            placeholder="Cari nama, nomor, tipe kamar, atau kos..."
            className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </label>
        <FilterButton onClick={() => setFilterOpen(true)} activeCount={activeFilterCount} className="md:min-w-[130px]" />
      </div>
      <RoomsFilterModal
        open={filterOpen}
        status={p.status}
        sort={p.sort}
        counts={p.counts}
        onClose={() => setFilterOpen(false)}
        onApply={(next) => {
          p.onStatus(next.status);
          p.onSort(next.sort);
        }}
      />
    </div>
  );
}
