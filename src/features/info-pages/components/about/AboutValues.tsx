import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { coreValues } from '@/features/info-pages/data/about.data';

export function AboutValues() {
  return (
    <section aria-labelledby="values-title" className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-80 w-96 rounded-full bg-mint/15 blur-[80px]"
      />

      <div className="relative mx-auto flex max-w-[968px] flex-col gap-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[520px] flex-col gap-2">
            <p className="text-2xs font-bold tracking-[0.12em] text-brand uppercase">Prinsip Kerja</p>
            <h2 id="values-title" className="text-2xl leading-9 font-extrabold text-ink sm:text-[30px]">
              Nilai-Nilai Inti yang Menjiwai Setiap Langkah
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-6 text-body">
            Empat pilar integritas yang mendasari setiap interaksi antara tim HuniYuk, pencari kamar, dan pemilik properti.
          </p>
        </div>

        <ul className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v, i) => {
            const isMint = i % 2 === 1;
            return (
              <li
                key={v.title}
                className={cn(
                  'flex flex-col gap-3.5 rounded-tl-[30px] rounded-tr-[12px] rounded-br-[30px] rounded-bl-[12px] p-5 shadow-[0_8px_24px_-12px_rgba(0,104,95,0.14)] transition hover:-translate-y-1',
                  isMint ? 'bg-[#D1FBEC] lg:mt-8' : 'bg-surface-low',
                )}
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-white text-brand shadow-xs">
                  <Icon icon={v.icon} className="size-5" aria-hidden="true" />
                </span>
                <span className={cn('text-2xs font-bold tracking-[0.08em] uppercase', isMint ? 'text-brand-green' : 'text-brand')}>
                  {v.eyebrow}
                </span>
                <h3 className="text-base leading-6 font-bold text-ink">{v.title}</h3>
                <p className="flex-1 text-xs leading-5 text-body">{v.desc}</p>
                <span className="flex items-center gap-1.5 pt-2 text-2xs font-medium text-muted">
                  <Icon icon="material-symbols:verified-outline" className="size-3.5 text-brand" aria-hidden="true" />
                  {v.tag}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
