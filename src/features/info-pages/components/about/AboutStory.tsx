import { Icon } from '@iconify/react';
import { storyHighlights, storyParagraphs } from '@/features/info-pages/data/about.data';

export function SectionEyebrow({ children }: { children: string }) {
  return <p className="text-2xs font-bold tracking-[0.12em] text-brand uppercase">{children}</p>;
}

export function AboutStory() {
  return (
    <section aria-labelledby="story-title" className="mx-auto grid max-w-[968px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-0">
      <div className="flex min-w-0 flex-col gap-4">
        <SectionEyebrow>Latar Belakang</SectionEyebrow>
        <h2 id="story-title" className="text-2xl leading-9 font-extrabold text-ink sm:text-[28px]">
          Lahir dari Keresahan Nyata Mahasiswa &amp; Pemilik Kos Tradisional
        </h2>
        {storyParagraphs.map((p) => (
          <p key={p.slice(0, 24)} className="text-sm leading-6 text-body">
            {p}
          </p>
        ))}
        <ul className="flex flex-wrap gap-2 pt-2">
          {storyHighlights.map((h) => (
            <li key={h.label} className="flex items-center gap-1.5 rounded-full bg-surface-mid px-3 py-1.5 text-xs font-semibold text-brand">
              <Icon icon={h.icon} className="size-4" aria-hidden="true" />
              {h.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-w-0 pb-10 lg:pb-0">
        <img src="/images/landing/hero-room.webp" alt="Suasana co-living HuniYuk" className="h-[300px] w-full rounded-3xl object-cover shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:h-[350px]" />

        <div className="absolute -bottom-2 left-4 flex w-48 flex-col gap-1 rounded-2xl bg-white p-4 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.12)] lg:-bottom-8 lg:-left-6">
          <span className="flex items-center gap-2">
            <Icon icon="material-symbols:groups-outline" className="size-5 text-brand" aria-hidden="true" />
            <span className="text-xl font-extrabold text-ink">50.000+</span>
          </span>
          <span className="text-xs font-semibold text-ink">Penghuni Aktif Bulanan</span>
          <span className="text-2xs text-muted">Tercatat di seluruh platform</span>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pr-4 pl-1.5 shadow-md backdrop-blur-sm lg:-right-4">
          <span className="flex size-7 items-center justify-center rounded-full bg-brand text-white">
            <Icon icon="material-symbols:cleaning-services-outline" className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-xs font-bold text-ink">Standardisasi 36 Titik</span>
            <span className="text-2xs text-muted">Inspeksi Kebersihan &amp; Sanitasi</span>
          </span>
        </div>
      </div>
    </section>
  );
}
