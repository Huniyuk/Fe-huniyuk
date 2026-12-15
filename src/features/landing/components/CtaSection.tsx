import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { SafeImage } from '@/shared/components/ui/SafeImage';

const perks = ['Pendaftaran 100% Gratis', 'Foto Kamar Gratis oleh Tim Kami', 'Penyewa Terverifikasi KTP'];

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="bg-white px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <MotionItem
        distance={40}
        hover
        className="relative mx-auto max-w-[1184px] overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#0B6B5C_0%,#138D75_55%,#1E8449_100%)] px-8 pt-10 pb-0 shadow-[0_25px_50px_-12px_rgba(11,107,92,0.3)] sm:px-12 sm:pt-12 lg:px-16 lg:py-16"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-mint/20 blur-[64px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 size-80 rounded-full bg-aqua/20 blur-[40px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 pb-10 lg:col-span-7 lg:pb-0">
            <p className="flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-2xs font-bold tracking-[0.05em] text-white uppercase backdrop-blur-md">
              <Icon icon="material-symbols:key-outline" className="size-4 text-mint" aria-hidden="true" />
              Khusus Pemilik Properti &amp; Juragan Kos
            </p>

            <h2
              id="cta-title"
              className="text-3xl leading-[1.15] font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[56px]"
            >
              Punya Kamar Kos Kosong? Pasang Iklan Sekarang!
            </h2>

            <p className="max-w-[600px] text-sm leading-relaxed text-white/90 sm:text-base">
              Raih ribuan penyewa terpercaya dalam hitungan hari. Dapatkan dashboard pengelolaan kamar pintar, foto
              kamar profesional cuma-cuma, dan sistem auto-billing langsung ke nomor penyewa.
            </p>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs leading-4 font-semibold tracking-[0.02em] text-white">
                  <Icon icon="material-symbols:check-circle-outline" className="size-[17px] text-mint" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                to={PATHS.register}
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-2xl bg-[#6EE7B7] px-7 py-3.5 text-sm font-bold whitespace-nowrap text-[#064E3B] shadow-[0_16px_28px_-6px_rgba(0,0,0,0.2)] transition hover:brightness-105 sm:text-base"
              >
                <Icon icon="material-symbols:add-business-outline" className="size-5" aria-hidden="true" />
                Daftarkan Kos Gratis
              </Link>
            </div>
          </div>

          <div className="relative flex items-end justify-center lg:col-span-5 lg:self-end">
            <SafeImage
              src="/images/landing/cta-building.webp"
              alt="Ilustrasi bangunan kos modern HuniYuk"
              className="w-full max-w-[380px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] lg:-mb-16 lg:max-w-[430px]"
              fallback={<div className="hidden" />}
            />
          </div>
        </div>
      </MotionItem>
    </section>
  );
}
