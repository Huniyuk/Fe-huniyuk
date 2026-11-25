import { useState, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { PRICE_RANGES, useKatalog, useKatalogStats } from '@/features/katalog';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { ListingCard } from '@/features/landing/components/ListingCard';
import { useLandingFilters } from '@/features/landing/hooks/useLandingFilters';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const PAGE = 6;
const chip = 'flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-2xs font-semibold text-ink shadow-xs';

export function ListingSection() {
  const { filters, apply, reset, active } = useLandingFilters();
  const { data, isPending, isError, error, refetch, isRefetching, isPlaceholderData } = useKatalog(filters);
  const { categories } = useKatalogStats();
  const [limit, setLimit] = useState(PAGE);

  const items = data ?? [];
  const visible = items.slice(0, limit);
  const price = PRICE_RANGES.find((r) => r.value === filters.harga && r.value);
  const tabs = [{ value: '', label: 'Semua Kos' }, ...categories.map((c) => ({ value: c.name, label: c.name }))];

  let content: ReactNode;
  if (isPending) {
    content = (
      <div role="status" aria-label="Memuat daftar kos" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-[440px] animate-pulse rounded-3xl bg-white" />
        ))}
      </div>
    );
  } else if (isError) {
    content = (
      <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-10 text-center">
        <Icon icon="material-symbols:cloud-off-outline" className="size-10 text-brand" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">Gagal memuat daftar kos</p>
        <p className="text-2xs text-body">{getErrorMessage(error)}</p>
        <button type="button" onClick={() => void refetch()} disabled={isRefetching} className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60">
          {isRefetching ? 'Memuat…' : 'Coba Lagi'}
        </button>
      </div>
    );
  } else if (items.length === 0) {
    content = (
      <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-10 text-center">
        <Icon icon="material-symbols:search-off" className="size-10 text-subtle" aria-hidden="true" />
        <p className="text-sm text-muted">{active ? 'Belum ada kos yang cocok dengan pencarianmu.' : 'Belum ada kos terverifikasi.'}</p>
        {active && (
          <button type="button" onClick={reset} className="text-sm font-semibold text-brand hover:underline">
            Hapus semua filter
          </button>
        )}
      </div>
    );
  } else {
    content = (
      <MotionGroup className={cn('grid items-stretch gap-8 transition-opacity md:grid-cols-2 lg:grid-cols-3', isPlaceholderData && 'opacity-60')}>
        {visible.map((l, i) => (
          <MotionItem key={l.id} index={i % PAGE} hover className="h-full">
            <ListingCard listing={l} />
          </MotionItem>
        ))}
      </MotionGroup>
    );
  }

  return (
    <section id="rekomendasi" aria-labelledby="rekomendasi-title" className="scroll-mt-20 bg-surface-low py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="rekomendasi-title"
          icon="material-symbols:local-fire-department-outline"
          eyebrow="Kos Terverifikasi HuniYuk"
          title="Rekomendasi Kos Terbaik Pilihan Penyewa"
          description="Setiap kos sudah diperiksa tim HuniYuk sebelum tampil di katalog."
          action={
            <div role="tablist" aria-label="Filter kategori" className="flex flex-wrap gap-2 self-start rounded-2xl bg-surface p-1.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] md:self-end">
              {tabs.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={filters.tipe === t.value}
                  onClick={() => {
                    setLimit(PAGE);
                    apply({ tipe: t.value }, { scroll: false });
                  }}
                  className={cn(
                    'rounded-xl px-4 py-2 text-xs leading-4 font-semibold tracking-[0.02em] transition',
                    filters.tipe === t.value ? 'bg-brand text-white' : 'text-body hover:bg-surface-low',
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          }
        />

        {(filters.lokasi || price) && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-2xs font-semibold text-muted">Filter aktif:</span>
            {filters.lokasi && (
              <button type="button" onClick={() => apply({ lokasi: '' }, { scroll: false })} className={chip} aria-label={`Hapus filter lokasi ${filters.lokasi}`}>
                <Icon icon="material-symbols:location-on-outline" className="size-3.5 text-brand" aria-hidden="true" />
                {filters.lokasi}
                <Icon icon="material-symbols:close" className="size-3.5" aria-hidden="true" />
              </button>
            )}
            {price && (
              <button type="button" onClick={() => apply({ harga: '' }, { scroll: false })} className={chip} aria-label={`Hapus filter harga ${price.label}`}>
                <Icon icon="material-symbols:payments-outline" className="size-3.5 text-brand" aria-hidden="true" />
                {price.label}
                <Icon icon="material-symbols:close" className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {content}

        {items.length > limit && (
          <div className="flex justify-center pt-6">
            <button
              type="button"
              onClick={() => setLimit((n) => n + PAGE)}
              className="flex items-center gap-2 rounded-2xl bg-surface-highest px-8 py-4 text-lg font-bold text-brand shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition hover:bg-surface-high sm:text-xl"
            >
              Muat {Math.min(PAGE, items.length - limit)} Kos Lainnya
              <Icon icon="material-symbols:keyboard-arrow-down" className="size-6" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
