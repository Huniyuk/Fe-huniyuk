import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export const cardClass = 'rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(19,27,46,0.05)] sm:p-6';

interface SectionCardProps {
  id: string;
  title: string;
  description?: string;
  /** Elemen di kanan judul (badge / tautan). */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Kartu putih bersudut 16px dengan judul section (Spesifikasi, Fasilitas, Aturan, Lokasi). */
export function SectionCard({ id, title, description, aside, children, className }: SectionCardProps) {
  return (
    <section aria-labelledby={id} className={cn(cardClass, 'flex flex-col gap-5', className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 id={id} className="text-xl leading-7 font-bold tracking-[-0.01em] text-ink">
            {title}
          </h2>
          {description && <p className="text-sm text-body">{description}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
