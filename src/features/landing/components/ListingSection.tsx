import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { ListingCard } from '@/features/landing/components/ListingCard';
import { listingFilters, listings } from '@/features/landing/data/listings.data';
import type { ListingFilter } from '@/features/landing/types/landing.type';

export function ListingSection() {
  const [filter, setFilter] = useState<ListingFilter>('semua');
  // Derived state: daftar hasil filter dihitung langsung.
  const visible = filter === 'semua' ? listings : listings.filter((l) => l.tags.includes(filter));

  return (
    <section id="rekomendasi" aria-labelledby="rekomendasi-title" className="scroll-mt-20 bg-surface-low py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="rekomendasi-title"
          icon="material-symbols:local-fire-department-outline"
          eyebrow="Paling Diminati Minggu Ini"
          title="Rekomendasi Kos Terbaik Pilihan Penyewa"
          description="Telah diperiksa langsung oleh tim kurator KosPedia dengan foto asli tanpa rekayasa lensa lebar berlebihan."
          action={
            <div role="tablist" aria-label="Filter rekomendasi" className="flex flex-wrap gap-2 self-start rounded-2xl bg-surface p-1.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] md:self-end">
              {listingFilters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.value}
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    'rounded-xl px-4 py-2 text-xs leading-4 font-semibold tracking-[0.02em] transition',
                    filter === f.value ? 'bg-brand text-white' : 'text-body hover:bg-surface-low',
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        />

        {visible.length === 0 ? (
          <p className="rounded-3xl bg-white p-10 text-center text-sm text-muted">Belum ada kos untuk filter ini.</p>
        ) : (
          <div className="grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}

        <div className="flex justify-center pt-6">
          <a
            href="#"
            className="flex items-center gap-2 rounded-2xl bg-surface-highest px-8 py-4 text-lg font-bold text-brand shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition hover:bg-surface-high sm:text-xl"
          >
            Muat 240+ Kos Lainnya di Seluruh Kota
            <Icon icon="material-symbols:keyboard-arrow-down" className="size-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
