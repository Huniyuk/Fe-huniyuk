import { useState, type FormEvent, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { FilterButton } from '@/shared/components/ui/FilterButton';
import { useKatalogStats } from '@/features/katalog';
import { LandingFilterModal } from '@/features/landing/components/LandingFilterModal';
import { useLandingFilters } from '@/features/landing/hooks/useLandingFilters';

function FieldShell({ icon, label, htmlFor, children }: { icon: string; label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex h-[68px] items-center gap-3 rounded-2xl bg-surface-low px-4 focus-within:ring-2 focus-within:ring-brand/30">
      <Icon icon={icon} className="size-5 shrink-0 text-body" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col">
        <label htmlFor={htmlFor} className="text-2xs font-semibold tracking-label text-body">
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

const control = 'w-full truncate bg-transparent text-base font-semibold text-ink outline-none sm:text-lg';
const POPULAR_LOCATIONS = [
  'Dekat Stasiun Tebet',
  'UGM Pogung Jogja',
  'Kukusan UI Depok',
  'BSD Green Office',
  'Dipatiukur Bandung',
];

export function HeroSearch() {
  const { filters, apply } = useLandingFilters();
  const { categories } = useKatalogStats();
  const [lokasi, setLokasi] = useState(filters.lokasi);
  const [tipe, setTipe] = useState(filters.tipe);
  const [harga, setHarga] = useState(filters.harga);
  const [filterOpen, setFilterOpen] = useState(false);
  const activeFilterCount = (tipe ? 1 : 0) + (harga ? 1 : 0);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    apply({ lokasi: lokasi.trim(), tipe, harga });
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 drop-shadow-[0_20px_25px_rgba(0,104,95,0.12)] sm:p-6">
      <form onSubmit={onSubmit} role="search" className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-7">
          <FieldShell icon="material-symbols:explore-outline" label="Lokasi / Kampus / Stasiun" htmlFor="search-location">
            <input
              id="search-location"
              name="location"
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              placeholder="Cth: Tebet, Dekat UI, UGM, BSD..."
              className={cn(control, 'placeholder:text-muted/70')}
            />
          </FieldShell>
        </div>
        <div className="lg:col-span-3">
          <FilterButton
            onClick={() => setFilterOpen(true)}
            activeCount={activeFilterCount}
            className="h-[68px] w-full rounded-2xl border-transparent bg-surface-low px-4 text-base hover:bg-surface-mid"
          />
        </div>
        <button
          type="submit"
          className="flex min-h-14 items-center justify-center gap-2 self-center rounded-2xl bg-brand text-lg font-semibold text-white shadow-[0_10px_15px_-3px_rgba(0,104,95,0.25),0_4px_6px_-4px_rgba(0,104,95,0.25)] transition hover:brightness-110 md:col-span-2 lg:col-span-2"
        >
          <Icon icon="material-symbols:search" className="size-5" aria-hidden="true" />
          Cari Kos
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-2xs font-semibold tracking-label text-muted">Populer:</span>
        {POPULAR_LOCATIONS.map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => {
              setLokasi(area);
              apply({ lokasi: area });
            }}
            className="rounded-full bg-surface-mid px-3 py-1 text-2xs font-medium tracking-label text-brand hover:bg-surface-high"
          >
            {area}
          </button>
        ))}
      </div>

      <LandingFilterModal
        open={filterOpen}
        tipe={tipe}
        harga={harga}
        categories={categories}
        onClose={() => setFilterOpen(false)}
        onApply={(next) => {
          setTipe(next.tipe);
          setHarga(next.harga);
          apply({ lokasi: lokasi.trim(), ...next });
        }}
      />
    </div>
  );
}