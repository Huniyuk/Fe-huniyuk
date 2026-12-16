import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { servicePillars } from '@/features/info-pages/data/about.data';

export function AboutPillars() {
  return (
    <section aria-labelledby="pillars-title" className="relative overflow-hidden bg-surface-low px-4 py-16 sm:px-6 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute top-12 left-8 size-72 rounded-full bg-mint/15 blur-[72px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-8 bottom-12 size-72 rounded-full bg-mint/15 blur-[72px]" />

      <div className="relative mx-auto flex max-w-[968px] flex-col items-center gap-10">
        <div className="flex max-w-[581px] flex-col items-center gap-2 text-center">
          <p className="text-2xs font-bold tracking-[0.12em] text-brand uppercase">Komitmen Layanan &amp; Ekosistem Terpadu</p>
          <h2 id="pillars-title" className="text-2xl leading-9 font-extrabold text-ink sm:text-[30px]">
            Kenapa Ribuan Anak Kos &amp; Pemilik Memilih HuniYuk
          </h2>
          <p className="text-sm leading-6 text-body">
            Standar kualitas hunian terdepan yang dirancang untuk kenyamanan jangka panjang tanpa rasa khawatir.
          </p>
        </div>

        <ul className="flex w-full max-w-[656px] flex-col gap-4">
          {servicePillars.map((p, i) => {
            const isMint = i % 2 === 1;
            return (
              <li
                key={p.title}
                className={cn(
                  'flex flex-col gap-3 rounded-tl-[30px] rounded-tr-[12px] rounded-br-[30px] rounded-bl-[12px] p-5 shadow-[0_8px_24px_-12px_rgba(0,104,95,0.14)] sm:flex-row sm:items-start sm:justify-between',
                  isMint ? 'bg-[#D1FBEC]' : 'bg-white',
                )}
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-xs">
                    <Icon icon={p.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-ink sm:text-base">{p.title}</h3>
                    <p className="text-xs leading-5 text-body">{p.desc}</p>
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-1 self-start text-2xs font-bold text-brand-green">
                  <Icon icon="material-symbols:verified" className="size-3.5" aria-hidden="true" />
                  {p.tag}
                </span>
              </li>
            );
          })}
        </ul>

        <Link
          to={`${PATHS.home}#rekomendasi`}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(0,104,95,0.4)] transition hover:brightness-110"
        >
          Cari Kos Terverifikasi
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
