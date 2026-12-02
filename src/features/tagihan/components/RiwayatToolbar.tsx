import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { Button } from '@/shared/components/ui/Button';
import { RIWAYAT_YEARS } from '@/features/tagihan/hooks/useRiwayatFilters';
import type { RiwayatFilters, StatusFilterApi, TagihanJenis } from '@/features/tagihan/types/tagihan.type';

const TABS: { value: '' | TagihanJenis; label: string }[] = [
  { value: '', label: 'Semua Transaksi' },
  { value: 'sewa', label: 'Sewa Kamar' },
  { value: 'tambahan', label: 'Deposit & Tambahan' },
];

const STATUS_OPTIONS: { value: StatusFilterApi; label: string }[] = [
  { value: 'semua', label: 'Semua Status Pembayaran' },
  { value: 'lunas', label: 'Lunas' },
  { value: 'menunggu_pembayaran', label: 'Menunggu Pembayaran' },
  { value: 'sedang_diproses', label: 'Sedang Diproses' },
  { value: 'kadaluarsa', label: 'Kedaluwarsa' },
  { value: 'batal', label: 'Batal' },
];

const control =
  'h-11 rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-3 focus:ring-brand/15';

interface RiwayatToolbarProps {
  filters: RiwayatFilters;
  onChange: (patch: Partial<RiwayatFilters>) => void;
  onReset: () => void;
  canReset: boolean;
  searchInput: string;
  onSearchInput: (value: string) => void;
  counts: Record<'' | TagihanJenis, number>;
  shown: number;
}

export function RiwayatToolbar({ filters, onChange, onReset, canReset, searchInput, onSearchInput, counts, shown }: RiwayatToolbarProps) {
  return (
    <>
      <div className="flex flex-col gap-3 border-b border-slate-200/70 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Jenis transaksi" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = filters.jenis === tab.value;
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange({ jenis: tab.value })}
                className={cn('flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition', active ? 'bg-brand text-white' : 'text-body hover:bg-surface-low')}
              >
                {tab.label}
                <span className={cn('rounded-full px-2 text-2xs', active ? 'bg-white/20' : 'bg-surface-mid')}>{counts[tab.value]}</span>
              </button>
            );
          })}
        </div>
        <p className="text-2xs text-muted">
          Menampilkan {shown} transaksi{filters.tahun ? ` tahun ${filters.tahun}` : ''}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-[auto_minmax(0,1fr)_160px_220px]">
        <Button variant="secondary" onClick={onReset} disabled={!canReset}>
          <Icon icon="material-symbols:filter-alt-off-outline" className="size-5" aria-hidden="true" />
          Reset Filter
        </Button>
        <label className="relative">
          <span className="sr-only">Cari transaksi</span>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInput(e.target.value)}
            placeholder="Cari nomor invoice, bulan sewa, atau metode..."
            className={cn(control, 'w-full pl-10')}
          />
        </label>
        <label>
          <span className="sr-only">Tahun</span>
          <select value={filters.tahun} onChange={(e) => onChange({ tahun: e.target.value })} className={cn(control, 'w-full cursor-pointer')}>
            {RIWAYAT_YEARS.map((y) => (
              <option key={y} value={y}>
                Tahun {y}
              </option>
            ))}
            <option value="">Semua Tahun</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Status pembayaran</span>
          <select
            value={filters.status}
            onChange={(e) => onChange({ status: e.target.value as RiwayatFilters['status'] })}
            className={cn(control, 'w-full cursor-pointer')}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </>
  );
}
