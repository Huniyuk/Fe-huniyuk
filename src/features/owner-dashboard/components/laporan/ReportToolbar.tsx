import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { FilterButton } from '@/shared/components/ui/FilterButton';
import type { ReportTab } from '@/features/owner-dashboard/types/owner-report.type';

const TABS: { value: ReportTab; label: string }[] = [
  { value: 'semua', label: 'Semua Laporan' },
  { value: 'menunggu', label: 'Laporan Baru' },
  { value: 'dalam_proses', label: 'Sedang Diproses' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'ditolak', label: 'Ditolak' },
];

interface ReportToolbarProps {
  tab: ReportTab;
  onTab: (t: ReportTab) => void;
  counts: Record<ReportTab, number>;
  search: string;
  onSearch: (v: string) => void;
  kategori: string;
  onOpenFilter: () => void;
}

export function ReportToolbar({ tab, onTab, counts, search, onSearch, kategori, onOpenFilter }: ReportToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-3 shadow-xs sm:p-4">
      <div role="tablist" aria-label="Status laporan" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
        {TABS.map((t) => {
          const active = tab === t.value;
          const alert = t.value === 'menunggu' && counts.menunggu > 0;
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTab(t.value)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition',
                active ? 'bg-brand text-white shadow-xs' : 'text-body hover:bg-surface-low',
              )}
            >
              {t.label}
              <span
                className={cn(
                  'min-w-5 rounded-full px-1.5 text-center text-2xs leading-5',
                  alert ? 'bg-danger text-white' : active ? 'bg-white/20 text-white' : 'bg-surface-mid text-body',
                )}
              >
                {counts[t.value]}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Cari laporan</span>
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Cari kamar / nama penghuni..."
            className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </label>
        <FilterButton onClick={onOpenFilter} activeCount={kategori ? 1 : 0} className="sm:min-w-[130px]" />
      </div>
    </div>
  );
}
