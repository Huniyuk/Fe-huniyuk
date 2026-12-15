import { Fragment } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { HeroSearch } from '@/features/landing/components/HeroSearch';
import { useUlasan } from '@/features/katalog';
import type { HeroMetric } from '@/features/landing/types/landing.type';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { SafeImage } from '@/shared/components/ui/SafeImage';

function useHeroMetrics(): HeroMetric[] {
  const { data: ulasan } = useUlasan();
  const reviews = ulasan ?? [];
  const avg = reviews.length ? reviews.reduce((s, u) => s + u.rating, 0) / reviews.length : null;

  return [
    {
      icon: 'material-symbols:apartment',
      tone: 'bg-aqua/40',
      value: '15.000+',
      label: 'Kos Aktif Tersebar',
    },
    {
      icon: 'material-symbols:star-outline',
      tone: 'bg-mint-bright/50',
      value: avg !== null ? `${avg.toFixed(1)} / 5.0` : '4.9 / 5.0',
      label: 'Rating Kepuasan',
    },
    {
      icon: 'material-symbols:receipt-long-outline',
      tone: 'bg-aqua/35',
      value: '100% Bebas',
      label: 'Biaya Admin Ekstra',
    },
  ];
}

export function HeroSection() {
  const metrics = useHeroMetrics();

  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(110deg,#F4FBF9_0%,#F8FCFB_46%,#DCF5EC_82%,#CFF0E4_100%)] pt-8 pb-12 lg:pt-11 lg:pb-16"
    >
      {/* Dekorasi 4 lingkaran mint sesuai referensi Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[62px] right-[30%] size-[140px] rounded-full bg-[#6CF8BB]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70px] right-[25%] size-[125px] rounded-full bg-[#6CF8BB]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70px] right-[0%] size-[170px] rounded-full bg-[#6CF8BB]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[42px] size-[120px] rounded-full bg-[#6CF8BB]/40"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col px-4 sm:px-6 lg:px-12">
        <div className="relative grid items-end gap-4 lg:grid-cols-12">
          <MotionItem className="z-10 flex flex-col gap-5 pb-6 lg:col-span-7 lg:pb-12">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-aqua/35 px-3.5 py-1.5 text-2xs font-bold tracking-[0.06em] text-brand uppercase">
              <Icon icon="material-symbols:check-circle-outline" className="size-4 text-brand-green" aria-hidden="true" />
              Platform Pencarian Kos #1 di Indonesia
            </p>

            <div>
              <h1
                id="hero-title"
                className="max-w-[640px] text-[38px] leading-[1.22] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[54px] lg:leading-[68px]"
              >
                Temukan Kos Impianmu yang{' '}
                <span className="relative inline-block pb-1.5 text-brand">
                  Nyaman, Strategis,
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-3 w-full text-brand-light/55"
                  >
                    <path
                      d="M2 7 Q 7 2, 12 7 T 22 7 T 32 7 T 42 7 T 52 7 T 62 7 T 72 7 T 82 7 T 92 7 T 102 7 T 112 7 T 122 7 T 132 7 T 142 7 T 152 7 T 162 7 T 172 7 T 182 7 T 192 7 T 202 7 T 212 7 T 222 7 T 232 7 T 242 7 T 252 7 T 262 7 T 272 7 T 282 7 T 292 7 T 302 7 T 312 7 T 322 7 T 332 7 T 342 7 T 352 7 T 358 7"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>{' '}
                dan Terpercaya
              </h1>
              <div aria-hidden="true" className="mt-3 flex items-center gap-1.5">
                <span className="h-1 w-10 rounded-full bg-brand" />
                <span className="h-1 w-2.5 rounded-full bg-brand/45" />
              </div>
            </div>

            <p className="max-w-[560px] text-base leading-7 text-body sm:text-[17px]">
              Ribuan pilihan kos mahasiswa dan karyawan terverifikasi di berbagai kota besar Indonesia dengan
              pembayaran aman, transparansi harga resmi, dan survei virtual langsung.
            </p>

            <ul className="flex flex-wrap items-center gap-4 pt-1 sm:flex-nowrap sm:gap-5">
              {metrics.map((m, i) => (
                <Fragment key={m.label}>
                  {i > 0 && <li aria-hidden="true" className="hidden h-9 w-px shrink-0 bg-outline/40 sm:block" />}
                  <li className="flex shrink-0 items-center gap-3">
                    <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-2xl text-brand', m.tone)}>
                      <Icon icon={m.icon} className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-base leading-6 font-bold text-ink sm:text-lg">{m.value}</span>
                      <span className="text-xs text-body sm:text-sm">{m.label}</span>
                    </span>
                  </li>
                </Fragment>
              ))}
            </ul>
          </MotionItem>

          <MotionItem
            index={2}
            distance={24}
            className="relative z-0 flex items-end justify-center lg:col-span-5 lg:justify-end"
          >
            <SafeImage
              src="/images/landing/hero-building.webp"
              alt="Ilustrasi gedung kos modern HuniYuk"
              className="w-full max-w-[430px] object-contain lg:-mb-8 lg:max-w-[475px]"
              fallback={
                <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,104,95,0.12)]">
                  <img
                    src="/images/landing/hero-room.webp"
                    alt="Kamar kos modern dengan kasur, meja kerja, dan jendela besar"
                    className="h-72 w-full object-cover sm:h-96 lg:h-[380px]"
                  />
                </div>
              }
            />
          </MotionItem>
        </div>

        <MotionItem index={3} className="relative z-20">
          <HeroSearch />
        </MotionItem>
      </div>
    </section>
  );
}
