import { Icon } from '@iconify/react';
import { storyHighlights, storyParagraphs } from '@/features/info-pages/data/about.data';

export function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-2xs font-bold tracking-[0.12em] text-brand uppercase">
      <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-brand" />
      {children}
    </p>
  );
}

export function AboutStory() {
  return (
    <section aria-labelledby="story-title" className="bg-white px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Narasi Kiri */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <SectionEyebrow>Latar Belakang</SectionEyebrow>
          <h2 id="story-title" className="text-2xl leading-[1.25] font-extrabold tracking-tight text-ink sm:text-[34px]">
            Lahir dari Keresahan Nyata Mahasiswa &amp; Pemilik Kos Tradisional
          </h2>
          <div className="flex flex-col gap-3.5 pt-1">
            {storyParagraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-sm leading-6 text-body sm:text-[15px] sm:leading-7">
                {p}
              </p>
            ))}
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
            {storyHighlights.map((h) => (
              <li key={h.label} className="flex items-center gap-2 text-xs font-bold text-ink sm:text-sm">
                <Icon icon={h.icon} className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {h.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Foto Kanan + Floating Badges */}
        <div className="relative min-w-0 pb-10 lg:col-span-6 lg:pb-6">
          <div className="overflow-hidden rounded-3xl shadow-[0_24px_48px_-14px_rgba(15,23,42,0.2)]">
            <img
              src="/images/about/story-team.jpeg"
              alt="Suasana co-living dan diskusi tim HuniYuk"
              className="h-[340px] w-full object-cover sm:h-[400px]"
            />
          </div>

          {/* Badge Kanan Atas */}
          <div className="absolute -top-4 right-3 flex items-center gap-2.5 rounded-2xl bg-brand px-4 py-2.5 text-white shadow-[0_12px_24px_-6px_rgba(0,104,95,0.4)] sm:-right-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
              <Icon icon="material-symbols:fact-check-outline" className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-bold">Standardisasi 36 Titik</span>
              <span className="text-2xs text-teal-100">Inspeksi Kebersihan &amp; Sanitasi</span>
            </span>
          </div>

          {/* Kartu Mengambang Kiri Bawah */}
          <div className="absolute -bottom-2 left-3 flex flex-col gap-1.5 rounded-2xl bg-white p-4 shadow-[0_20px_35px_-8px_rgba(15,23,42,0.14)] sm:bottom-0 sm:-left-5 sm:p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-mint-bright/45 text-brand">
                <Icon icon="material-symbols:groups-outline" className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-xl leading-none font-extrabold text-ink">50.000+</span>
                <span className="mt-1 text-2xs font-medium text-muted">Penghuni Aktif Bulanan</span>
              </div>
            </div>
            <span className="flex items-center gap-1.5 pt-1 text-2xs font-semibold text-brand">
              <Icon icon="material-symbols:check-circle-outline" className="size-3.5" aria-hidden="true" />
              Tercatat di seluruh platform
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
