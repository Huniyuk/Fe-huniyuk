import { useState, type FormEvent, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PRICE_RANGES, useKatalogStats } from '@/features/katalog';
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

export function HeroSearch() {
  const { filters, apply } = useLandingFilters();
  const { categories, popularAreas } = useKatalogStats();
  const [lokasi, setLokasi] = useState(filters.lokasi);
  const [tipe, setTipe] = useState(filters.tipe);
  const [harga, setHarga] = useState(filters.harga);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    apply({ lokasi: lokasi.trim(), tipe, harga });
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 drop-shadow-[0_20px_25px_rgba(0,104,95,0.12)] sm:p-6">
      <form onSubmit={onSubmit} role="search" className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-4">
          <FieldShell icon="material-symbols:explore-outline" label="Lokasi / Kampus / Stasiun" htmlFor="search-location">
            <input
              id="search-location"
              name="location"
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              placeholder={popularAreas[0] ? `Cth: ${popularAreas.slice(0, 2).join(', ')}...` : 'Cth: Tebet, Dekat UI, UGM, BSD...'}
              className={cn(control, 'placeholder:text-muted/70')}
            />
          </FieldShell>
        </div>
        <div className="lg:col-span-3">
          <FieldShell icon="material-symbols:door-front-outline" label="Tipe Kos" htmlFor="search-type">
            <select id="search-type" name="type" value={tipe} onChange={(e) => setTipe(e.target.value)} className={cn(control, 'cursor-pointer')}>
              <option value="">Semua Tipe Kos</option>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </FieldShell>
        </div>
        <div className="lg:col-span-3">
          <FieldShell icon="material-symbols:payments-outline" label="Rentang Harga" htmlFor="search-price">
            <select id="search-price" name="price" value={harga} onChange={(e) => setHarga(e.target.value)} className={cn(control, 'cursor-pointer')}>
              {PRICE_RANGES.map((p) => (
                <option key={p.label} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </FieldShell>
        </div>
        <button
          type="submit"
          className="flex min-h-14 items-center justify-center gap-2 self-center rounded-2xl bg-brand text-lg font-semibold text-white shadow-[0_10px_15px_-3px_rgba(0,104,95,0.25),0_4px_6px_-4px_rgba(0,104,95,0.25)] transition hover:brightness-110 md:col-span-2 lg:col-span-2"
        >
          <Icon icon="material-symbols:search" className="size-5" aria-hidden="true" />
          Cari Kos
        </button>
      </form>

      {popularAreas.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-2xs font-semibold tracking-label text-muted">Populer:</span>
          {popularAreas.map((area) => (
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
      )}
    </div>
  );
}