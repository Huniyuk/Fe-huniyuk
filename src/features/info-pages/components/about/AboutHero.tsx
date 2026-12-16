import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { aboutMetrics } from '@/features/info-pages/data/about.data';

export function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-surface-low px-4 pt-8 pb-14 sm:px-6 lg:px-10 lg:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-8 size-80 rounded-full bg-brand/10 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 size-72 rounded-full bg-mint/20 blur-[64px]" />

      <div className="relative mx-auto flex max-w-[968px] flex-col gap-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-body">
          <Link to={PATHS.home} className="flex items-center gap-1 hover:text-brand">
            <Icon icon="material-symbols:home-outline" className="size-3.5" aria-hidden="true" />
            Beranda
          </Link>
          <Icon icon="material-symbols:chevron-right" className="size-3.5 text-muted" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-brand">
            Tentang Kami
          </span>
        </nav>

        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-[640px] flex-col gap-4">
            <p className="flex w-fit items-center gap-1.5 rounded-full border border-brand/20 bg-white/80 px-3 py-1 text-2xs font-bold tracking-[0.04em] text-brand">
              <Icon icon="material-symbols:verified-user-outline" className="size-3.5" aria-hidden="true" />
              Tentang HuniYuk
            </p>

            <h1
              id="about-title"
              className="text-[32px] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[48px] lg:leading-[56px]"
            >
              Menghubungkan Pencari Hunian &amp; Juragan Kos dengan Kenyamanan Terpercaya
            </h1>
          </div>

          <img
            src="/images/mascots/mascot-sparkle.webp"
            alt="Maskot HuniYuk"
            className="mx-auto size-44 shrink-0 object-contain sm:size-52 lg:mx-0 lg:size-[234px]"
          />
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {aboutMetrics.map((m) => (
            <li
              key={m.label}
              className="relative flex flex-col gap-1.5 overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-[0_10px_25px_-12px_rgba(0,104,95,0.16)]"
            >
              <Icon
                icon={m.icon}
                className="pointer-events-none absolute -right-2 -bottom-2 size-16 text-brand/8"
                aria-hidden="true"
              />
              <span className="text-2xs font-bold tracking-[0.08em] text-muted uppercase">{m.label}</span>
              <span className="text-2xl font-extrabold text-brand sm:text-3xl">{m.value}</span>
              <span className="relative text-xs leading-5 text-body">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
