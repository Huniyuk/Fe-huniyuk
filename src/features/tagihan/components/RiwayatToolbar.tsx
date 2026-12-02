import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { RiwayatFilters, TagihanJenis } from '@/features/tagihan/types/tagihan.type';

const TABS: { value: '' | TagihanJenis; label: string }[] = [
  { value: '', label: 'Semua Transaksi' },
  { value: 'sewa', label: 'Sewa Kamar' },
  { value: 'tambahan', label: 'Deposit & Tambahan' },
];

interface RiwayatToolbarProps {
  filters: RiwayatFilters;
  onChange: (patch: Partial<RiwayatFilters>) => void;
  searchInput: string;
  onSearchInput: (value: string) => void;
  counts: Record<'' | TagihanJenis, number>;
  activeFilterCount: number;
  onOpenFilter: () => void;
}

export function RiwayatToolbar({
  filters,
  onChange,
  searchInput,
  onSearchInput,
  counts,
  activeFilterCount,
  onOpenFilter,
}: RiwayatToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Jenis transaksi" className="inline-flex w-fit flex-wrap gap-1 rounded-xl bg-surface-low p-1">
          {TABS.map((tab) => {
            const active = filters.jenis === tab.value;
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange({ jenis: tab.value })}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition',
                  active ? 'bg-white text-brand-green shadow-xs' : 'text-body hover:text-ink',
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-bold',
                    active ? 'bg-mint-bright/50 text-brand-green' : 'bg-surface-mid text-muted',
                  )}
                >
                  {counts[tab.value]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-body">
          Menampilkan catatan periode sewa <strong className="font-semibold text-ink">{filters.tahun ? `Tahun ${filters.tahun}` : 'Semua Periode'}</strong>
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-[440px]">
          <span className="sr-only">Cari transaksi</span>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInput(e.target.value)}
            placeholder="Cari nomor invoice, bulan sewa, atau metode..."
            className="h-10.5 w-full rounded-xl border border-slate-200 bg-surface-low/60 pr-4 pl-10 text-xs text-ink outline-none transition placeholder:text-muted focus:border-brand focus:bg-white focus:ring-3 focus:ring-brand/15"
          />
        </label>

        <button
          type="button"
          onClick={onOpenFilter}
          className={cn(
            'inline-flex h-10.5 items-center justify-between gap-3 rounded-xl border px-4 text-xs font-semibold transition sm:min-w-[120px]',
            activeFilterCount > 0
              ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0F766E]'
              : 'border-slate-200 bg-surface-low/60 text-ink hover:border-slate-300 hover:bg-white',
          )}
        >
          <span className="flex items-center gap-2">
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-[#0D9488] text-[10px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </span>
          <Icon icon="material-symbols:keyboard-arrow-down" className="size-4.5 text-slate-500" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}