import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { ArrowLink, SectionHeading } from '@/features/landing/components/SectionHeading';
import { categories } from '@/features/landing/data/landing.data';

export function CategorySection() {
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

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const accent = c.accent === 'green' ? 'text-brand-green' : 'text-brand';
            return (
              <li key={c.id}>
                <a
                  href="#rekomendasi"
                  className="group flex h-full flex-col justify-between rounded-3xl bg-surface-low p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_25px_-5px_rgba(0,104,95,0.1)]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className={cn('flex size-14 items-center justify-center rounded-2xl', c.tone, accent)}>
                        <Icon icon={c.icon} className="size-7" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-surface-high px-3 py-1 text-2xs font-bold tracking-label text-body">
                        {c.count}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl font-bold text-ink">{c.name}</h3>
                      <p className="text-sm leading-[23px] text-body">{c.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-10">
                    <span className={cn('text-xs leading-4 font-semibold tracking-[0.02em]', accent)}>{c.priceFrom}</span>
                    <span
                      className={cn(
                        'flex size-9 items-center justify-center rounded-full transition group-hover:translate-x-0.5',
                        c.accent === 'green' ? 'bg-brand-green/10' : 'bg-brand/10',
                        accent,
                      )}
                    >
                      <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
