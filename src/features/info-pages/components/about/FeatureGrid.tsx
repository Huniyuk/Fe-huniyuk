import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import type { FeatureCard } from '@/features/info-pages/data/about.data';

interface FeatureGridProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: FeatureCard[];
  variant?: 'staggered' | 'rows';
}

export function FeatureGrid({
  id,
  eyebrow,
  title,
  description,
  items,
  variant = 'staggered',
}: FeatureGridProps) {
  if (variant === 'rows') {
    return (
      <section
        aria-labelledby={id}
        className="relative overflow-hidden bg-[linear-gradient(180deg,#EBF5FE_0%,#F4F5FE_52%,#EBF8F4_100%)] px-4 py-16 sm:px-6 lg:px-12 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] -left-20 size-[500px] rounded-full bg-[radial-gradient(circle,#B2F5DF_0%,#D9F9EE_45%,transparent_72%)] opacity-85 blur-2xl" />
          <div className="absolute -right-20 -bottom-20 size-[480px] rounded-full bg-[radial-gradient(circle,#B2F5DF_0%,#D9F9EE_45%,transparent_72%)] opacity-80 blur-2xl" />

          <div className="absolute top-32 right-[7.5%] hidden grid-cols-5 gap-2.5 md:grid">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className="size-1 rounded-full bg-[#97CFC2]" />
            ))}
          </div>

          <div className="absolute bottom-24 left-[6.8%] hidden grid-cols-5 gap-2.5 md:grid">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className="size-1 rounded-full bg-[#97CFC2]" />
            ))}
          </div>

          <div className="absolute top-[58%] left-[11.2%] hidden size-14 rounded-full border border-[#A7D5CA] lg:block" />
          <div className="absolute top-[46%] right-[4.2%] hidden size-22 rounded-full border border-[#A7D5CA] lg:block" />
          <div className="absolute right-[9.8%] bottom-28 hidden size-14 rounded-full border border-[#A7D5CA] lg:block" />
        </div>

        <div className="relative mx-auto flex max-w-[880px] flex-col gap-10">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-2.5 text-center">
            <p className="text-2xs font-bold tracking-[0.12em] text-[#0B6B5C] uppercase">
              {eyebrow}
            </p>
            <h2 id={id} className="text-2xl leading-[1.22] font-extrabold tracking-tight text-[#1E293B] sm:text-[36px]">
              {title}
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
              {description}
            </p>
          </div>

          <ul className="flex flex-col gap-5">
            {items.map((item, idx) => {
              const isMint = idx % 2 === 1;
              return (
                <li
                  key={item.title}
                  className={cn(
                    'relative flex flex-col justify-between gap-3 rounded-tl-[32px] rounded-tr-[14px] rounded-br-[34px] rounded-bl-[16px] px-6 py-6 transition duration-300 hover:-translate-y-0.5 sm:px-8 sm:py-7',
                    isMint
                      ? 'bg-[#D1FBE8]'
                      : 'bg-white shadow-[0_8px_24px_-14px_rgba(15,23,42,0.06)]',
                  )}
                >
                  <span className="inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold text-[#0B6B5C] sm:absolute sm:top-5 sm:right-7">
                    <Icon icon={item.tagIcon} className="size-3.5 shrink-0" aria-hidden="true" />
                    {item.tag}
                  </span>

                  <div className="flex items-start gap-4 sm:items-center sm:gap-5 sm:pr-36">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#00685F] text-white shadow-[0_6px_14px_-4px_rgba(0,104,95,0.35)]">
                      <Icon icon={item.icon} className="size-7" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base leading-snug font-bold text-[#1E293B] sm:text-[18px]">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-[1.6] text-slate-600 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex justify-center pt-2">
            <Link
              to={`${PATHS.home}#rekomendasi`}
              className="inline-flex items-center gap-2 rounded-full bg-[#00685F] px-8 py-3.5 text-xs font-bold text-white shadow-[0_14px_28px_-6px_rgba(0,104,95,0.45)] transition hover:brightness-110 sm:text-sm"
            >
              Cari Kos Terverifikasi
              <Icon icon="material-symbols:arrow-forward-rounded" className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 lg:px-12 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 size-[460px] rounded-full bg-[radial-gradient(circle,#B5F5DF_0%,#D9F9EE_42%,transparent_72%)] opacity-85 blur-2xl" />

        <div className="absolute top-10 right-16 hidden grid-cols-6 gap-2.5 md:grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="size-1 rounded-full bg-[#97CFC2]" />
          ))}
        </div>

        <div className="absolute top-[33%] right-[2.8%] hidden size-14 rounded-full border border-[#A7D5CA] lg:block" />
        <div className="absolute bottom-[54px] left-[49.2%] hidden size-16 -translate-x-1/2 rounded-full border border-[#A7D5CA] lg:block" />
      </div>

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-14">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-2.5 text-center">
          <p className="text-2xs font-bold tracking-[0.12em] text-[#0B6B5C] uppercase">
            {eyebrow}
          </p>
          <h2 id={id} className="text-2xl leading-tight font-extrabold tracking-tight text-ink sm:text-[36px]">
            {title}
          </h2>
          <p className="max-w-lg text-xs leading-relaxed text-body sm:text-sm">
            {description}
          </p>
        </div>

        <ul className="relative z-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((v, idx) => {
            const isMint = idx % 2 === 1;
            return (
              <li
                key={v.title}
                className={cn(
                  'flex min-h-[385px] flex-col justify-between gap-7 rounded-tl-[32px] rounded-tr-[14px] rounded-br-[36px] rounded-bl-[20px] p-7 transition duration-300 hover:-translate-y-1 sm:p-8',
                  isMint
                    ? 'bg-[#CCFCE7] lg:mt-14'
                    : 'bg-[#F1F2FC]',
                )}
              >
                <div className="flex flex-col gap-3">
                  <span className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-white text-[#0B6B5C] shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)]">
                    <Icon icon={v.icon} className="size-6" aria-hidden="true" />
                  </span>

                  <span className="text-[11px] font-bold tracking-[0.06em] text-[#0B6B5C] uppercase">
                    {v.eyebrow}
                  </span>

                  <h3 className="text-[19px] leading-[1.32] font-bold text-[#1E293B]">
                    {v.title}
                  </h3>

                  <p className="pt-0.5 text-[13px] leading-[1.65] text-slate-600 sm:text-sm">
                    {v.desc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Icon icon={v.tagIcon} className="size-3.5 text-slate-500" aria-hidden="true" />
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
