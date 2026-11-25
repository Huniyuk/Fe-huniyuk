import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { CurationFilters, CurationStatus } from '@/features/admin-dashboard/types/admin-curation.type';

const n = new Intl.NumberFormat('id-ID');

const TABS: { value: CurationStatus; label: string }[] = [
  { value: 'menunggu', label: 'Menunggu Kurasi Kos' },
  { value: 'terverifikasi', label: 'Semua Kos Terverifikasi' },
  { value: 'revisi', label: 'Perlu Revisi' },
  { value: 'ditolak', label: 'Ditolak' },
];

const selectBox = 'w-full appearance-none rounded-xl bg-surface-low py-2.5 pr-4 pl-10 text-sm font-medium text-ink outline-none focus:ring-2 focus:ring-brand/30';

interface CurationToolbarProps {
  tab: CurationStatus;
  onTab: (t: CurationStatus) => void;
  counts: Record<CurationStatus, number>;
  search: string;
  onSearch: (v: string) => void;
  filters: CurationFilters;
  onFilter: <K extends keyof CurationFilters>(key: K, value: CurationFilters[K]) => void;
  options: { types: string[]; cities: string[] };
}

function Select({ icon, label, value, onChange, children }: { icon: string; label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <Icon icon={icon} className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-body" aria-hidden="true" />
      <select value={value} onChange={(e) => onChange(e.target.value)} className={selectBox}>
        {children}
      </select>
    </label>
  );
}

export function CurationToolbar({ tab, onTab, counts, search, onSearch, filters, onFilter, options }: CurationToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="Status kurasi" className="flex gap-1 overflow-x-auto rounded-xl bg-surface-low p-1.5">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => onTab(t.value)}
            className={cn(
              'shrink-0 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition',
              tab === t.value ? 'bg-brand text-white shadow-xs' : 'text-ink hover:bg-white/70',
            )}
          >
            {t.label} ({n.format(counts[t.value])})
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.6fr_1.1fr_0.8fr_0.8fr]">
        <label className="relative md:col-span-2 xl:col-span-1">
          <span className="sr-only">Cari kos</span>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Cari nama kos, alamat / kota, atau nama pemilik kos..."
            className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </label>
        <Select icon="material-symbols:home-outline" label="Tipe kos" value={filters.type} onChange={(v) => onFilter('type', v)}>
          <option value="">Semua Tipe Kos (Campur/Putra/Putri)</option>
          {options.types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
        <Select icon="material-symbols:filter-list" label="Status kelayakan" value={filters.kelayakan} onChange={(v) => onFilter('kelayakan', v as CurationFilters['kelayakan'])}>
          <option value="">Status Kelayakan</option>
          <option value="lengkap">Data Lengkap</option>
          <option value="belum">Belum Lengkap</option>
        </Select>
        <Select icon="material-symbols:location-on-outline" label="Area atau kota" value={filters.city} onChange={(v) => onFilter('city', v)}>
          <option value="">Semua Area / Kota</option>
          {options.cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
