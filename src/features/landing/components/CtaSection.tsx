import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { SafeImage } from '@/shared/components/ui/SafeImage';

const perks = ['Pendaftaran 100% Gratis', 'Foto Kamar Gratis oleh Tim Kami', 'Penyewa Terverifikasi KTP'];

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="bg-surface px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <MotionItem
        distance={40}
        hover
        className="relative mx-auto max-w-[1184px] overflow-hidden rounded-[40px] bg-[linear-gradient(159deg,var(--color-brand)_0%,var(--color-brand-light)_50%,var(--color-brand-green)_100%)] px-8 pt-10 pb-0 shadow-[0_25px_50px_-12px_rgba(0,104,95,0.25)] sm:px-12 sm:pt-12 lg:px-16 lg:py-16"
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
              className="text-[34px] leading-[1.15] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px] lg:leading-[60px]"
            >
              Punya Kamar Kos Kosong? Pasang Iklan Sekarang!
            </h2>

            <p className="max-w-[620px] text-base leading-7 text-on-brand-light sm:text-lg">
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
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-mint px-8 py-4 text-base font-bold whitespace-nowrap text-on-mint shadow-[0_20px_25px_-5px_rgba(0,0,0,0.12),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition hover:brightness-105 sm:text-lg"
              >
                <Icon icon="material-symbols:add-business-outline" className="size-6" aria-hidden="true" />
                Daftarkan Kos Gratis
              </Link>
            </div>
          </div>

          <div className="relative flex items-end justify-center lg:col-span-5 lg:self-end">
            <SafeImage
              src="/images/landing/cta-building.webp"
              alt="Ilustrasi bangunan kos modern HuniYuk"
              className="w-full max-w-[380px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)] lg:-mb-16 lg:max-w-[430px]"
              fallback={<div className="hidden" />}
            />
          </div>
        </div>
      </MotionItem>
    </section>
  );
}