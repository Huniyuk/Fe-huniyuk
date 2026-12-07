import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

const SORTS: { value: RoomSort; label: string }[] = [
  { value: 'nomor-asc', label: 'Urutan: Nomor Kamar (Ascending)' },
  { value: 'nomor-desc', label: 'Urutan: Nomor Kamar (Descending)' },
  { value: 'harga-asc', label: 'Urutan: Tarif Termurah' },
  { value: 'harga-desc', label: 'Urutan: Tarif Termahal' },
];

const STATUS_PILLS: { value: RoomStatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'terisi', label: 'Terisi' },
  { value: 'tersedia', label: 'Kosong/Siap Huni' },
  { value: 'tiket', label: 'Ada Tiket Perbaikan' },
];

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
  return (
    <div className="flex flex-col gap-3">
      {/* Baris 1: Tab Lantai + Search + Dropdown Urutan */}
      <div className="flex flex-col gap-3 rounded-2xl border border-surface-mid/70 bg-white p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter lantai" className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {['', ...p.floors].map((f) => {
            const active = p.floor === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => p.onFloor(f)}
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition',
                  active ? 'bg-brand text-white shadow-xs' : 'bg-surface-low text-body hover:bg-surface-mid',
                )}
              >
                {f ? `Lantai ${f} (${p.floorCount(f)})` : `Semua Lantai (${p.total})`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <label className="relative min-w-[230px] flex-1">
            <span className="sr-only">Cari kamar</span>
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={p.search}
              onChange={(e) => p.onSearch(e.target.value)}
              placeholder="Cari nomor kamar, nama penghuni, atau..."
              className="w-full rounded-xl border border-surface-mid bg-surface-low py-2 pr-3 pl-9 text-xs text-ink outline-none placeholder:text-muted focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
          </label>

          <div className="relative">
            <select
              aria-label="Urutkan kamar"
              value={p.sort}
              onChange={(e) => p.onSort(e.target.value as RoomSort)}
              className="w-full appearance-none rounded-xl border border-surface-mid bg-white py-2 pr-9 pl-3.5 text-xs font-semibold text-ink outline-none transition hover:border-brand/50 focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-auto"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <Icon
              icon="material-symbols:unfold-more-rounded"
              className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Baris 2: Filter Pills Status + Keterangan */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-2xs font-bold tracking-wider text-muted uppercase">STATUS:</span>
          {STATUS_PILLS.map((item) => {
            const active = p.status === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => p.onStatus(item.value)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-semibold transition',
                  active
                    ? 'bg-aqua/70 font-bold text-on-aqua shadow-2xs'
                    : 'bg-white text-body hover:bg-surface-mid/70',
                )}
              >
                {item.label} ({p.counts[item.value]})
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-1.5 text-2xs text-muted">
          <Icon icon="material-symbols:info-outline" className="size-3.5 shrink-0" aria-hidden="true" />
          Menampilkan semua inventaris aktif properti
        </p>
      </div>
    </div>
  );
}