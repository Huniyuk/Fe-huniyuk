import { Icon } from '@iconify/react';
import { storyHighlights, storyParagraphs } from '@/features/info-pages/data/about.data';

export function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-2xs font-bold tracking-[0.12em] text-brand uppercase">
      <span className="h-0.5 w-4 rounded-full bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

export function AboutStory() {
  return (
    <section aria-labelledby="story-title" className="bg-white px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[968px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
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
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 pt-2">
            {storyHighlights.map((h) => (
              <li key={h.label} className="flex items-center gap-1.5 text-xs font-bold text-ink">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white">
                  <Icon icon={h.icon} className="size-3" aria-hidden="true" />
                </span>
                {h.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0 pb-10 lg:pb-0">
          <img
            src="/images/about/story-team.webp"
            alt="Tim kurator dan pengembang HuniYuk berdiskusi"
            className="h-[300px] w-full rounded-2xl object-cover shadow-[0_25px_50px_-12px_rgba(0,0,0,0.22)] sm:h-[340px]"
          />

          <div className="absolute -bottom-2 left-4 flex w-48 flex-col gap-1 rounded-2xl bg-white p-4 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.12)] lg:-bottom-6 lg:-left-6">
            <span className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon icon="material-symbols:groups-outline" className="size-4" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold text-ink">50.000+</span>
            </span>
            <span className="text-xs font-semibold text-ink">Penghuni Aktif Bulanan</span>
            <span className="flex items-center gap-1 text-2xs font-medium text-brand-green">
              <Icon icon="material-symbols:check-circle" className="size-3.5" aria-hidden="true" />
              Tercatat di seluruh platform
            </span>
          </div>

          <div className="absolute -top-4 right-4 flex items-center gap-2.5 rounded-xl bg-brand px-3.5 py-2 text-white shadow-lg lg:-right-4">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white/15">
              <Icon icon="material-symbols:verified-outline" className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-bold leading-tight">Standardisasi 36 Titik</span>
              <span className="text-[10px] text-white/80">Inspeksi Kebersihan &amp; Sanitasi</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
