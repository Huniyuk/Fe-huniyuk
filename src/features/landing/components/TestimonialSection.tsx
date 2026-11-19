import { Icon } from '@iconify/react';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { testimonials } from '@/features/landing/data/social-proof.data';

export function TestimonialSection() {
  return (
    <section aria-labelledby="testimoni-title" className="bg-surface py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="testimoni-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Cerita Dari Penghuni"
          title="Kata Mereka yang Sudah Menemukan Kos Impian"
          description="Lebih dari 40.000 mahasiswa dan pekerja kantoran telah menghemat waktu serta terhindar dari kos mengecewakan melalui KosPedia."
        />

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface-low drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <div className="flex flex-1 flex-col gap-4 p-8 pb-6">
                  <div className="flex text-brand" role="img" aria-label="Rating 5 dari 5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Icon key={i} icon="material-symbols:star-rounded" className="size-[17px]" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="text-base leading-[26px] text-ink italic">“{t.quote}”</blockquote>
                </div>
                <figcaption className="flex items-center gap-4 bg-surface-high/40 px-6 pt-4 pb-6">
                  <img src={t.avatar} alt="" className="size-12 rounded-full object-cover shadow-xs" loading="lazy" />
                  <span className="flex flex-col">
                    <span className="text-lg leading-[26px] font-bold text-ink">{t.name}</span>
                    <span className="text-2xs font-medium tracking-label text-body">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
