import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { KosVerificationFilterModal } from '@/features/admin-dashboard/components/filters/KosVerificationFilterModal';
import type { CurationFilters, CurationStatus } from '@/features/admin-dashboard/types/admin-curation.type';

const n = new Intl.NumberFormat('id-ID');

const TABS: { value: CurationStatus; label: string }[] = [
  { value: 'menunggu', label: 'Menunggu Kurasi Kos' },
  { value: 'terverifikasi', label: 'Semua Kos Terverifikasi' },
  { value: 'revisi', label: 'Perlu Revisi' },
  { value: 'ditolak', label: 'Ditolak' },
];

interface CurationToolbarProps {
  tab: CurationStatus;
  onTab: (t: CurationStatus) => void;
  counts: Record<CurationStatus, number>;
  search: string;
  onSearch: (v: string) => void;
  filters: CurationFilters;
  onFilter: <K extends keyof CurationFilters>(key: K, value: CurationFilters[K]) => void;
  onApplyFilters?: (next: CurationFilters) => void;
  options: { types: string[]; cities: string[] };
}

export function CurationToolbar({
  tab,
  onTab,
  counts,
  search,
  onSearch,
  filters,
  onFilter,
  onApplyFilters,
  options,
}: CurationToolbarProps) {
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  const activeFilterCount = [
    filters.type,
    filters.eligibilityStatus || filters.kelayakan,
    filters.docCompleteness,
    filters.photoCompleteness,
    filters.city,
  ].filter(Boolean).length;

  const handleApplyModal = (next: CurationFilters) => {
    if (onApplyFilters) {
      onApplyFilters(next);
      return;
    }
    onFilter('type', next.type);
    onFilter('kelayakan', next.kelayakan);
    onFilter('eligibilityStatus', next.eligibilityStatus);
    onFilter('docCompleteness', next.docCompleteness);
    onFilter('photoCompleteness', next.photoCompleteness);
    onFilter('city', next.city);
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="Status kurasi"
          className="flex gap-1 overflow-x-auto rounded-xl bg-surface-low p-1.5"
        >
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
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative">
            <span className="sr-only">Cari kos</span>
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Cari nama kos, alamat / kota, atau nama pemilik kos..."
              className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
            />
          </label>
          <button
            type="button"
            onClick={() => setFilterModalOpen(true)}
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition',
              activeFilterCount > 0
                ? 'border-brand bg-brand/10 text-brand'
                : 'border-line bg-surface-low text-ink hover:border-brand hover:bg-white',
            )}
          >
            <Icon icon="material-symbols:tune" className="size-4.5 text-brand" aria-hidden="true" />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <KosVerificationFilterModal
        key={filterModalOpen ? 'open' : 'closed'}
        open={filterModalOpen}
        filters={filters}
        cities={options.cities}
        onClose={() => setFilterModalOpen(false)}
        onApply={handleApplyModal}
      />
    </>
  );
}