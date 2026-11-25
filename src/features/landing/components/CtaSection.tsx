import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const perks = ['Pendaftaran 100% Gratis', 'Foto Kamar Gratis oleh Tim Kami', 'Penyewa Terverifikasi KTP'];

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="bg-surface px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <MotionItem distance={40} hover className="relative mx-auto max-w-[1184px] overflow-hidden rounded-[40px] bg-[linear-gradient(159deg,var(--color-brand)_0%,var(--color-brand-light)_50%,var(--color-brand-green)_100%)] p-8 shadow-[0_25px_50px_-12px_rgba(0,104,95,0.25)] sm:p-12 lg:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-mint/20 blur-[64px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 size-80 rounded-full bg-aqua/20 blur-[40px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <p className="flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-2xs font-bold tracking-[0.05em] text-white uppercase backdrop-blur-md">
              <Icon icon="material-symbols:key-outline" className="size-4 text-mint" aria-hidden="true" />
              Khusus Pemilik Properti &amp; Juragan Kos
            </p>
            <h2
              id="cta-title"
              className="text-[34px] leading-[1.15] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px] lg:leading-16"
            >
              Punya Kamar Kos Kosong? Pasang Iklan Sekarang!
            </h2>
            <p className="max-w-[681px] text-base leading-[29px] text-on-brand-light sm:text-lg">
              Raih ribuan penyewa terpercaya dalam hitungan hari. Dapatkan dashboard pengelolaan kamar pintar, foto
              kamar profesional cuma-cuma, dan sistem auto-billing langsung ke nomor penyewa.
            </p>
            <ul className="flex flex-wrap gap-4 pt-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs leading-4 font-semibold tracking-[0.02em] text-white">
                  <Icon icon="material-symbols:check-circle-outline" className="size-[17px] text-mint" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <Link
              to={PATHS.register}
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-mint px-6 py-4 text-lg font-bold whitespace-nowrap text-on-mint shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition hover:brightness-105 xl:text-xl"
            >
              <Icon icon="material-symbols:add-business-outline" className="size-6" aria-hidden="true" />
              Daftarkan Kos Gratis
            </Link>
            <a
              href="https://wa.me/6283854985505"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white/15 px-6 py-4 text-lg font-semibold whitespace-nowrap text-white backdrop-blur-md transition hover:bg-white/25 xl:text-xl"
            >
              <Icon icon="material-symbols:support-agent" className="size-6" aria-hidden="true" />
              Konsultasi via WhatsApp
            </a>
          </div>
        </div>
      </MotionItem>
    </section>
  );
}
