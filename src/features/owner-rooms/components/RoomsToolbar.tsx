import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

const STATUS: { value: RoomStatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'terisi', label: 'Terisi' },
  { value: 'kosong', label: 'Kosong/Siap Huni' },
  { value: 'tiket', label: 'Ada Tiket Perbaikan' },
];

const SORTS: { value: RoomSort; label: string }[] = [
  { value: 'nomor-asc', label: 'Nomor Kamar (Ascending)' },
  { value: 'nomor-desc', label: 'Nomor Kamar (Descending)' },
  { value: 'harga-asc', label: 'Tarif Termurah' },
  { value: 'harga-desc', label: 'Tarif Termahal' },
];

const chip = 'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition';

interface RoomsToolbarProps {
  total: number;
  floors: number[];
  floorCount: (f: number) => number;
  floor: number;
  onFloor: (f: number) => void;
  search: string;
  onSearch: (v: string) => void;
  sort: RoomSort;
  onSort: (s: RoomSort) => void;
  status: RoomStatusFilter;
  onStatus: (s: RoomStatusFilter) => void;
  counts: Record<RoomStatusFilter, number>;
}

export function RoomsToolbar(p: RoomsToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5">
      <div role="tablist" aria-label="Filter lantai" className="flex gap-2 overflow-x-auto pb-1">
        {[0, ...p.floors].map((f) => (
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
            placeholder="Cari nomor kamar, nama penghuni, atau tipe..."
            className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </label>
        <label className="md:w-72">
          <span className="sr-only">Urutan</span>
          <select value={p.sort} onChange={(e) => p.onSort(e.target.value as RoomSort)} className="w-full rounded-xl bg-surface-low px-3.5 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand/30">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                Urutan: {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-2xs font-bold tracking-label text-muted">STATUS:</span>
        {STATUS.map((s) => (
          <button key={s.value} type="button" aria-pressed={p.status === s.value} onClick={() => p.onStatus(s.value)} className={cn(chip, p.status === s.value ? 'bg-aqua text-brand' : 'border border-line text-body hover:bg-surface-low')}>
            {s.label} ({p.counts[s.value]})
          </button>
        ))}
      </div>
    </div>
  );
}
