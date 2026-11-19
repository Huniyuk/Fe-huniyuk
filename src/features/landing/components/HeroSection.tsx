import { Fragment } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { HeroSearch } from '@/features/landing/components/HeroSearch';
import { heroMetrics } from '@/features/landing/data/landing.data';

function FloatingBadge({ icon, tone, title, subtitle, className }: { icon: string; tone: string; title: string; subtitle: string; className: string }) {
  return (
    <div
      className={cn(
        'absolute flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_20px_25px_-5px_rgba(0,104,95,0.15),0_8px_10px_-6px_rgba(0,104,95,0.15)]',
        className,
      )}
    >
      <span className={cn('flex size-10 items-center justify-center rounded-xl text-white', tone)}>
        <Icon icon={icon} className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="text-xs leading-4 font-bold tracking-[0.02em] text-ink">{title}</span>
        <span className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-body">{subtitle}</span>
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-linear-to-b from-surface-low via-surface to-surface pt-10 pb-16 lg:pt-14 lg:pb-24"
    >
      {/* Blob gradasi dekoratif */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-48 size-96 rounded-full bg-aqua/30 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-1/4 -right-36 bottom-[14.55%] w-[486px] rounded-full bg-mint/20 blur-[64px]" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="flex w-fit items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-2xs font-bold tracking-[0.05em] text-brand uppercase">
              <Icon icon="material-symbols:verified-outline" className="size-4" aria-hidden="true" />
              Platform Pencarian Kos #1 di Indonesia
            </p>

            <h1
              id="hero-title"
              className="text-[38px] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px] lg:leading-16"
            >
              Temukan Kos Impianmu yang{' '}
              <span className="text-brand underline decoration-brand-green/30 decoration-wavy decoration-[5px] underline-offset-8">
                Nyaman, Strategis,
              </span>{' '}
              dan Terpercaya
            </h1>

            <p className="max-w-[681px] text-base leading-7 text-body sm:text-lg">
              Ribuan pilihan kos mahasiswa dan karyawan terverifikasi di berbagai kota besar Indonesia dengan
              pembayaran aman, transparansi harga resmi, dan survei virtual langsung.
            </p>

            <ul className="flex flex-wrap items-center gap-6 pt-2">
              {heroMetrics.map((m, i) => (
                <Fragment key={m.label}>
                  {i > 0 && <li aria-hidden="true" className="hidden h-8 w-px bg-outline/50 sm:block" />}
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
          </div>

          <div className="relative mx-4 sm:mx-6 lg:col-span-5 lg:mx-0">
            <div className="relative overflow-hidden rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,104,95,0.1)]">
              <img
                src="/images/landing/hero-room.jpg"
                alt="Kamar kos modern dengan kasur, meja kerja, dan jendela besar"
                className="h-72 w-full object-cover sm:h-96 lg:h-[436px]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/40 via-ink/0 to-ink/0" />
            </div>
            <FloatingBadge
              icon="material-symbols:thumb-up-outline"
              tone="bg-brand-green"
              title="98% Terisi"
              subtitle="Rekomendasi Favorit"
              className="-top-6 -right-4"
            />
            <FloatingBadge
              icon="material-symbols:verified-user-outline"
              tone="bg-brand"
              title="100% Terverifikasi"
              subtitle="Survei Tim KosPedia"
              className="-bottom-6 -left-6"
            />
          </div>
        </div>

        <HeroSearch />
      </div>
    </section>
  );
}
