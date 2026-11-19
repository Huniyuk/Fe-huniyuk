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
    <section aria-labelledby="cta-title" className="px-4 py-16 sm:px-6 lg:px-10">
      <div className="relative mx-auto flex max-w-[968px] flex-col items-start gap-6 overflow-hidden rounded-3xl bg-[linear-gradient(145deg,var(--color-teal-600)_0%,var(--color-teal-700)_50%,var(--color-teal-950)_100%)] p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:p-12">
        <img src="/images/contact/topo-pattern.svg" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full object-cover opacity-20 mix-blend-screen" />
        <p className="relative rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-50 backdrop-blur-sm">Langkah Nyata Hari Ini</p>
        <h2 id="cta-title" className="relative max-w-[565px] text-2xl leading-9 font-extrabold text-white sm:text-[30px]">
          Siap Menemukan Kos Impian atau Mengembangkan Bisnis Kos Anda?
        </h2>
        <p className="relative max-w-[565px] text-sm leading-6 text-teal-50/90">
          Bergabunglah dengan puluhan ribu anak kos yang tenang dan ratusan Juragan Kos yang telah menikmati kemudahan pencatatan
          otomatis bersama HuniYuk.
        </p>
        <div className="relative flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link to={`${PATHS.home}#rekomendasi`} className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-50">
            <Icon icon="material-symbols:search" className="size-4" aria-hidden="true" />
            Jelajahi Kos Pilihan
          </Link>
          <Link to={PATHS.register} className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            <Icon icon="material-symbols:storefront-outline" className="size-4" aria-hidden="true" />
            Gabung Jadi Mitra Juragan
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
      />
      <FeatureGrid
        id="pillars-title"
        eyebrow="Komitmen Layanan & Ekosistem Terpadu"
        title="Kenapa Ribuan Anak Kos & Pemilik Memilih HuniYuk"
        description="Standar kualitas hunian terdepan yang dirancang untuk kenyamanan jangka panjang tanpa rasa khawatir."
        items={servicePillars}
        tinted
      />
      <AboutCta />
    </InfoLayout>
  );
}
