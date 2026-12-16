import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { aboutMetrics } from '@/features/info-pages/data/about.data';
import { SafeImage } from '@/shared/components/ui/SafeImage';

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-[linear-gradient(125deg,#E2F4F0_0%,#F1F6FC_48%,#EAF1FB_100%)] px-4 pt-6 pb-14 sm:px-6 lg:px-10 lg:pt-8 lg:pb-16"
    >
      {/* Glow lembut di latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 size-[420px] rounded-full bg-[#B5EFE1]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] bottom-10 size-[380px] rounded-full bg-[#D5E4FA]/50 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-[1160px] flex-col gap-5">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-body sm:text-sm">
          <Link to={PATHS.home} className="inline-flex items-center gap-1 transition hover:text-brand">
            <Icon icon="material-symbols:home-outline-rounded" className="size-4" aria-hidden="true" />
            Beranda
          </Link>
          <span aria-hidden="true" className="text-muted">/</span>
          <span aria-current="page" className="font-semibold text-brand">Tentang Kami</span>
        </nav>

        {/* Hero 2 Kolom: Teks Kiri + Maskot Rumah Kanan */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-[0_4px_14px_rgba(0,104,95,0.08)]">
              <Icon icon="material-symbols:eco-outline" className="size-4" aria-hidden="true" />
              Tentang HuniYuk
            </p>

            <h1
              id="about-title"
              className="max-w-[600px] text-3xl leading-[1.18] font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[46px] lg:leading-[56px]"
            >
              Menghubungkan Pencari Hunian &amp; Juragan Kos dengan Kenyamanan Terpercaya
            </h1>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
            {/* Ambient glow hijau mint di belakang maskot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6CF8BB]/35 blur-2xl sm:size-[310px] lg:left-auto lg:right-4 lg:translate-x-0"
            />
            {/* Ground shadow mint lembut di bawah kaki maskot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 left-1/2 h-8 w-[210px] -translate-x-1/2 rounded-full bg-[#008378]/20 blur-xl sm:w-[250px] lg:left-auto lg:right-8 lg:translate-x-0"
            />

            <SafeImage
              src="/images/about/mascot-about.png"
              alt="Maskot Rumah HuniYuk"
              className="relative z-10 w-full max-w-[260px] object-contain drop-shadow-[0_20px_28px_rgba(0,131,120,0.22)] sm:max-w-[310px]"
              fallback={
                <div className="flex size-52 items-center justify-center rounded-3xl bg-white/80 text-brand shadow-sm">
                  <Icon icon="material-symbols:home-rounded" className="size-24" />
                </div>
              }
            />
          </div>
        </div>

        {/* 4 Kartu Statistik */}
        <ul className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutMetrics.map((m) => (
            <li
              key={m.label}
              className="relative flex flex-col gap-1 overflow-hidden rounded-2xl border border-white/90 bg-white p-5 shadow-[0_14px_30px_-8px_rgba(0,104,95,0.10),0_4px_12px_-4px_rgba(0,104,95,0.05)] sm:p-6"
            >
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                {m.label}
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-brand sm:text-[28px]">
                {m.value}
              </span>
              <span className="text-xs leading-5 text-body">
                {m.note}
              </span>

              <Icon
                icon={m.icon}
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-3 size-14 text-brand/[0.08]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
