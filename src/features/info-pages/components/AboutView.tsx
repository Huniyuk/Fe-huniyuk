import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { InfoLayout } from '@/features/info-pages/components/InfoLayout';
import { AboutHero } from '@/features/info-pages/components/about/AboutHero';
import { AboutStory } from '@/features/info-pages/components/about/AboutStory';
import { AboutVisionMission } from '@/features/info-pages/components/about/AboutVisionMission';
import { FeatureGrid } from '@/features/info-pages/components/about/FeatureGrid';
import { coreValues, servicePillars } from '@/features/info-pages/data/about.data';

function AboutCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-[#F3F4FC] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="relative mx-auto flex max-w-[1160px] flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#00685F_0%,#0B7B6F_52%,#00524A_100%)] p-8 shadow-[0_24px_48px_-14px_rgba(0,104,95,0.35)] sm:p-12 lg:flex-row lg:items-center">
        <div className="relative flex max-w-[640px] flex-col gap-4">
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-2xs font-semibold text-teal-50 backdrop-blur-xs">
            <Icon icon="material-symbols:stars-outline" className="size-3.5" aria-hidden="true" />
            Langkah Nyata Hari Ini
          </p>
          <h2 id="cta-title" className="text-2xl leading-[1.28] font-extrabold text-white sm:text-[34px]">
            Siap Menemukan Kos Impian atau Mengembangkan Bisnis Kos Anda?
          </h2>
          <p className="text-sm leading-6 text-teal-50/90 sm:text-[15px]">
            Bergabunglah dengan puluhan ribu anak kos yang tenang dan ratusan Juragan Kos yang telah menikmati kemudahan pencatatan otomatis bersama HuniYuk.
          </p>
        </div>

        <div className="relative shrink-0">
          <Link
            to={`${PATHS.home}#rekomendasi`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-brand shadow-[0_12px_24px_-6px_rgba(0,0,0,0.2)] transition hover:bg-teal-50 sm:w-auto"
          >
            <Icon icon="material-symbols:search" className="size-4" aria-hidden="true" />
            Jelajahi Kos Pilihan
          </Link>
        </div>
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
      <FeatureGrid
        id="values-title"
        eyebrow="Prinsip Kerja"
        title="Nilai-Nilai Inti yang Menjiwai Setiap Langkah"
        description="Empat pilar integritas yang mendasari setiap interaksi antara tim HuniYuk, pencari kamar, dan pemilik properti."
        items={coreValues}
        variant="staggered"
      />
      <FeatureGrid
        id="pillars-title"
        eyebrow="Komitmen Layanan & Ekosistem Terpadu"
        title="Kenapa Ribuan Anak Kos & Pemilik Memilih HuniYuk"
        description="Standar kualitas hunian terdepan yang dirancang untuk kenyamanan jangka panjang tanpa rasa khawatir."
        items={servicePillars}
        variant="rows"
      />
      <AboutCta />
    </InfoLayout>
  );
}
