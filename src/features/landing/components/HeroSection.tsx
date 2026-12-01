import { Fragment } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { HeroSearch } from '@/features/landing/components/HeroSearch';
import { useKatalogStats, useUlasan } from '@/features/katalog';
import type { HeroMetric } from '@/features/landing/types/landing.type';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { SafeImage } from '@/shared/components/ui/SafeImage';

function useHeroMetrics(): HeroMetric[] {
  const { total, isPending } = useKatalogStats();
  const { data: ulasan } = useUlasan();
  const reviews = ulasan ?? [];
  const avg = reviews.length ? reviews.reduce((s, u) => s + u.rating, 0) / reviews.length : null;

  const formattedTotal = isPending ? '15.000+' : total > 0 ? `${total.toLocaleString('id-ID')}+` : '15.000+';

  return [
    {
      icon: 'material-symbols:apartment',
      tone: 'bg-aqua/40',
      value: formattedTotal,
      label: 'Kos Aktif Tersebar',
    },
    {
      icon: 'material-symbols:star-outline',
      tone: 'bg-mint-bright/50',
      value: avg !== null ? `${avg.toFixed(1)} / 5.0` : '4.9 / 5.0',
      label: 'Rating Kepuasan',
    },
  ];
}

export function HeroSection() {
  const metrics = useHeroMetrics();

  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(108deg,#F5FBF9_0%,#F6FCFA_44%,#CBEFE3_76%,#B8EAD9_100%)] pt-8 pb-12 lg:pt-10 lg:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-36 size-80 rounded-full bg-aqua/20 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-4 right-8 h-[480px] w-[560px] rounded-full bg-mint/50 blur-[84px]" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col px-4 sm:px-6 lg:px-12">
        <div className="relative grid items-end gap-6 lg:grid-cols-12">
          <MotionItem className="z-10 flex flex-col gap-5 pb-6 lg:col-span-6 lg:pb-14">
            <h1
              id="hero-title"
              className="max-w-[520px] text-[40px] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px] lg:leading-[64px]"
            >
              Temukan Kos Impianmu yang{' '}
              <span className="text-brand underline decoration-brand-green/35 decoration-wavy decoration-[4px] underline-offset-8">
                Nyaman, Strategis,
              </span>{' '}
              dan Terpercaya
            </h1>

            <p className="max-w-[520px] text-base leading-7 text-body sm:text-[17px]">
              Ribuan pilihan kos mahasiswa dan karyawan terverifikasi di berbagai kota besar Indonesia dengan
              pembayaran aman, transparansi harga resmi, dan survei virtual langsung.
            </p>

            <ul className="flex flex-wrap items-center gap-6 pt-1">
              {metrics.map((m, i) => (
                <Fragment key={m.label}>
                  {i > 0 && <li aria-hidden="true" className="hidden h-9 w-px bg-outline/50 sm:block" />}
                  <li className="flex items-center gap-3">
                    <span className={cn('flex size-11 items-center justify-center rounded-2xl text-brand', m.tone)}>
                      <Icon icon={m.icon} className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-lg leading-[26px] font-bold text-ink">{m.value}</span>
                      <span className="text-sm text-body">{m.label}</span>
                    </span>
                  </li>
                </Fragment>
              ))}
            </ul>
          </MotionItem>

          <MotionItem
            index={2}
            distance={24}
            className="relative z-0 flex items-end justify-center lg:col-span-6 lg:justify-end"
          >
            <SafeImage
              src="/images/landing/hero-building.png"
              alt="Ilustrasi gedung kos modern HuniYuk"
              className="w-full max-w-[540px] object-contain lg:-mb-10 lg:max-w-[600px]"
              fallback={
                <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,104,95,0.12)]">
                  <img
                    src="/images/landing/hero-room.jpg"
                    alt="Kamar kos modern dengan kasur, meja kerja, dan jendela besar"
                    className="h-72 w-full object-cover sm:h-96 lg:h-[400px]"
                  />
                </div>
              }
            />
          </MotionItem>
        </div>

        {/* Search Bar berada di layer depan (z-20) sehingga menimpa tepi bawah gedung seperti desain */}
        <MotionItem index={3} className="relative z-20">
          <HeroSearch />
        </MotionItem>
      </div>
    </section>
  );
}