import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { useKatalogStats } from '@/features/katalog';
import { ArrowLink, SectionHeading } from '@/features/landing/components/SectionHeading';
import { CATEGORY_META, DEFAULT_CATEGORY_META } from '@/features/landing/data/landing.data';
import { useLandingFilters } from '@/features/landing/hooks/useLandingFilters';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const metaFor = (name: string) => CATEGORY_META.find((m) => m.match.test(name)) ?? DEFAULT_CATEGORY_META;

const DEFAULT_CATEGORIES = [
  { name: 'Kos Putra', count: 3420, minPrice: 650000 },
  { name: 'Kos Putri', count: 4150, minPrice: 750000 },
  { name: 'Kos Campur', count: 5800, minPrice: 900000 },
  { name: 'Kos Eksklusif', count: 2120, minPrice: 2200000 },
];

export function CategorySection() {
  const { categories, isPending } = useKatalogStats();
  const { apply } = useLandingFilters();

  const mergedCategories = DEFAULT_CATEGORIES.map((def) => {
    const keyword = def.name.replace(/^kos\s+/i, '');
    const found = categories.find((c) => new RegExp(keyword, 'i').test(c.name));
    return found ?? def;
  });

  const extraCategories = categories.filter(
    (c) => !DEFAULT_CATEGORIES.some((def) => new RegExp(def.name.replace(/^kos\s+/i, ''), 'i').test(c.name)),
  );

  const displayCategories = [...mergedCategories, ...extraCategories];

  return (
    <section aria-labelledby="kategori-title" className="bg-surface py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="kategori-title"
          icon="material-symbols:category-outline"
          eyebrow="Klasifikasi Pilihan Hunian"
          title="Pilih Kategori Kos Sesuai Kebutuhanmu"
          description="Setiap orang punya standar kenyamanan yang berbeda. Pilih jenis kamar yang paling sesuai dengan gaya hidup, rutinitas kerja, dan preferensi pribadimu."
          action={<ArrowLink href="#rekomendasi">Lihat Semua Kategori</ArrowLink>}
        />

        <MotionGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isPending
            ? Array.from({ length: 4 }, (_, i) => <li key={i} className="h-64 animate-pulse rounded-3xl bg-surface-low" />)
            : displayCategories.map((c, i) => {
                const meta = metaFor(c.name);
                const accent = meta.accent === 'green' ? 'text-brand-green' : 'text-brand';
                return (
                  <MotionItem as="li" index={i} hover key={c.name}>
                    <button
                      type="button"
                      onClick={() => apply({ tipe: c.name })}
                      className="group flex h-full w-full flex-col justify-between rounded-3xl bg-surface-low p-6 text-left transition-shadow hover:shadow-[0_20px_25px_-5px_rgba(0,104,95,0.1)]"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className={cn('flex size-14 items-center justify-center rounded-2xl', meta.tone, accent)}>
                            <Icon icon={meta.icon} className="size-7" aria-hidden="true" />
                          </span>
                          <span className="rounded-full bg-surface-high px-3 py-1 text-2xs font-bold tracking-label text-body">
                            {c.count.toLocaleString('id-ID')}+ Kos
                          </span>
                        </div>
                        <div className="flex flex-col gap-2">
                          <h3 className="text-xl font-bold text-ink">{c.name}</h3>
                          <p className="text-sm leading-[23px] text-body">{meta.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-10">
                        <span className={cn('text-xs leading-4 font-semibold tracking-[0.02em]', accent)}>Mulai {formatRupiah(c.minPrice)}/bln</span>
                        <span
                          className={cn(
                            'flex size-9 items-center justify-center rounded-full transition group-hover:translate-x-0.5',
                            meta.accent === 'green' ? 'bg-brand-green/10' : 'bg-brand/10',
                            accent,
                          )}
                        >
                          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </MotionItem>
                );
              })}
        </MotionGroup>
      </div>
    </section>
  );
}