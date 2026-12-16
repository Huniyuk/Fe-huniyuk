import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { InfoLayout } from '@/features/info-pages/components/InfoLayout';
import { AboutHero } from '@/features/info-pages/components/about/AboutHero';
import { AboutStory } from '@/features/info-pages/components/about/AboutStory';
import { AboutVisionMission } from '@/features/info-pages/components/about/AboutVisionMission';
import { AboutValues } from '@/features/info-pages/components/about/AboutValues';
import { AboutPillars } from '@/features/info-pages/components/about/AboutPillars';

function AboutCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-surface-low px-4 pt-4 pb-16 sm:px-6 lg:px-10">
      <div className="relative mx-auto flex max-w-[968px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#00685F_0%,#005049_55%,#00685F_100%)] p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:p-10 lg:flex-row lg:items-center">
        <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 size-60 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/3 size-52 rounded-full bg-mint-bright/20 blur-2xl" />

        <div className="relative flex max-w-[540px] flex-col gap-3">
          <p className="flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-2xs font-semibold text-white backdrop-blur-sm">
            <Icon icon="material-symbols:auto-awesome" className="size-3.5" aria-hidden="true" />
            Langkah Nyata Hari Ini
          </p>
          <h2 id="cta-title" className="text-2xl leading-8 font-extrabold text-white sm:text-[28px] sm:leading-9">
            Siap Menemukan Kos Impian atau Mengembangkan Bisnis Kos Anda?
          </h2>
          <p className="text-sm leading-6 text-teal-50/90">
            Bergabunglah dengan puluhan ribu anak kos yang tenang dan ratusan Juragan Kos yang telah menikmati kemudahan
            pencatatan otomatis bersama HuniYuk.
          </p>
        </div>

        <Link
          to={`${PATHS.home}#rekomendasi`}
          className="relative flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-bold text-brand shadow-md transition hover:bg-teal-50"
        >
          <Icon icon="material-symbols:search" className="size-4" aria-hidden="true" />
          Jelajahi Kos Pilihan
        </Link>
      </div>
    </section>
  );
}

export function AboutView() {
  return (
    <InfoLayout title="Tentang Kami">
      <AboutHero />
      <AboutStory />
      <AboutVisionMission />
      <AboutValues />
      <AboutPillars />
      <AboutCta />
    </InfoLayout>
  );
}
