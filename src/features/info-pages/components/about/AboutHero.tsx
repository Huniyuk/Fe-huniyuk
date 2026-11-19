import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { aboutMetrics } from '@/features/info-pages/data/about.data';

export function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-linear-to-b from-surface-low to-surface px-4 pt-10 pb-14 sm:px-6 lg:px-10 lg:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-aqua/25 blur-[64px]" />

      <div className="relative mx-auto flex max-w-[968px] flex-col gap-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-body">
          <Link to={PATHS.home} className="hover:text-brand">Beranda</Link>
          <span aria-hidden="true" className="text-muted">/</span>
          <span aria-current="page" className="font-semibold text-brand">Tentang Kami</span>
        </nav>

        <p className="w-fit rounded-full bg-brand/10 px-3 py-1 text-2xs font-bold tracking-[0.05em] text-brand uppercase">
          Tentang HuniYuk / KosPedia
        </p>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h1 id="about-title" className="max-w-[634px] text-[32px] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:leading-[56px]">
            Menghubungkan Pencari Hunian &amp; Juragan Kos dengan <span className="text-brand">Kenyamanan Terpercaya</span>
          </h1>
          <p className="max-w-[320px] text-base leading-7 text-body">
            HuniYuk hadir untuk mentransformasi pengalaman mencari, menyewa, dan mengelola kos-kosan di Indonesia menjadi
            serba praktis, transparan, dan aman berbasis teknologi modern.
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {aboutMetrics.map((m) => (
            <li key={m.label} className="flex flex-col gap-2 rounded-2xl border border-white bg-white p-5 shadow-[0_10px_25px_-12px_rgba(0,104,95,0.2)]">
              <span className="flex items-center justify-between">
                <span className="text-2xs font-bold tracking-[0.08em] text-muted uppercase">{m.label}</span>
                <Icon icon={m.icon} className="size-5 text-brand" aria-hidden="true" />
              </span>
              <span className="text-2xl font-extrabold text-ink sm:text-3xl">{m.value}</span>
              <span className="text-xs leading-5 text-body">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
