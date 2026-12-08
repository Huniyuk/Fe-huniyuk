import { Icon } from '@iconify/react';
import { Dropdown } from '@/shared/components/ui/Dropdown';
import { cn } from '@/shared/utils/cn';
import type { RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

const floorTab = 'shrink-0 rounded-xl px-4 py-2 text-xs whitespace-nowrap transition';
const statusPill = 'shrink-0 rounded-full px-3.5 py-1.5 text-2xs whitespace-nowrap transition';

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
  { value: 'maintenance', label: 'Dalam Perbaikan' },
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
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter lantai" className="flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
          {['', ...p.floors].map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={p.floor === f}
              onClick={() => p.onFloor(f)}
              className={cn(
                floorTab,
                p.floor === f
                  ? 'bg-brand font-bold text-white shadow-2xs'
                  : 'bg-surface-low font-semibold text-body hover:bg-surface-mid',
              )}
            >
              {f === '__none__' ? `Tanpa Lantai (${p.floorCount(f)})` : f ? `Lantai ${f} (${p.floorCount(f)})` : `Semua Lantai (${p.total})`}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative flex-1 sm:w-72 xl:w-80">
            <span className="sr-only">Cari kamar</span>
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={p.search}
              onChange={(e) => p.onSearch(e.target.value)}
              placeholder="Cari nomor kamar, nama penghuni, atau tipe..."
              className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-10 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
            />
          </label>

          <div className="shrink-0 sm:w-64">
            <span className="sr-only">Urutkan daftar kamar</span>
            <Dropdown id="rooms-sort" size="sm" value={p.sort} options={SORTS} onChange={(v) => p.onSort(v)} className="border-none bg-surface-low py-2.5 text-sm font-semibold" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div role="group" aria-label="Filter status kamar" className="flex flex-wrap items-center gap-2">
          <span className="pr-1 text-2xs font-bold tracking-wider text-muted uppercase">Status:</span>
          {STATUS_PILLS.map((pill) => {
            const active = p.status === pill.value;
            return (
              <button
                key={pill.value}
                type="button"
                aria-pressed={active}
                onClick={() => p.onStatus(pill.value)}
                className={cn(
                  statusPill,
                  active
                    ? 'bg-aqua font-bold text-[#00201d]'
                    : 'bg-white font-semibold text-body shadow-2xs hover:bg-surface-low',
                )}
              >
                {pill.label} ({p.counts[pill.value]})
              </button>
            );
          })}
        </div>

        <p className="flex items-center gap-1.5 text-2xs font-medium text-muted">
          <Icon icon="material-symbols:info-outline" className="size-3.5 shrink-0" aria-hidden="true" />
          Menampilkan seluruh inventaris aktif properti
        </p>
      </div>
    </div>
  );
}
