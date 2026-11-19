import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { FeatureCard } from '@/features/info-pages/data/about.data';
import { SectionEyebrow } from '@/features/info-pages/components/about/AboutStory';

interface FeatureGridProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: FeatureCard[];
  tinted?: boolean;
}

/** Grid 4 kartu — dipakai section "Nilai-Nilai Inti" dan "Kenapa Memilih HuniYuk". */
export function FeatureGrid({ id, eyebrow, title, description, items, tinted }: FeatureGridProps) {
  return (
    <section aria-labelledby={id} className={cn('px-4 py-16 sm:px-6 lg:px-10', tinted && 'bg-surface-low')}>
      <div className="mx-auto flex max-w-[968px] flex-col gap-10">
        <div className="flex max-w-[581px] flex-col gap-3">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 id={id} className="text-2xl leading-9 font-extrabold text-ink sm:text-[30px]">
            {title}
          </h2>
          <p className="text-sm leading-6 text-body">{description}</p>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((v) => (
            <li key={v.title} className="flex flex-col gap-4 rounded-3xl border border-line/50 bg-white p-5 shadow-[0_4px_20px_-8px_rgba(0,104,95,0.15)] transition hover:-translate-y-1 hover:shadow-[0_20px_30px_-12px_rgba(0,104,95,0.25)]">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white shadow-[0_8px_14px_-6px_rgba(0,104,95,0.5)]">
                  <Icon icon={v.icon} className="size-5" aria-hidden="true" />
                </span>
                <span className="text-2xs font-bold tracking-[0.08em] text-muted uppercase">{v.eyebrow}</span>
              </div>
              <h3 className="text-base leading-6 font-bold text-ink">{v.title}</h3>
              <p className="flex-1 text-sm leading-6 text-body">{v.desc}</p>
              <span className="flex w-fit items-center gap-1 rounded-full bg-surface-mid px-2.5 py-1 text-2xs font-semibold text-brand">
                <Icon icon="material-symbols:check-circle" className="size-3.5" aria-hidden="true" />
                {v.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
