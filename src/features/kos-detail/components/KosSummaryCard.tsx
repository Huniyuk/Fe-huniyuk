import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { cardClass } from '@/features/kos-detail/components/SectionCard';
import type { ChipTone, KosDetail } from '@/features/kos-detail/types/kos-detail.type';

const CHIP_TONE: Record<ChipTone, string> = {
  brand: 'bg-teal-50 text-brand',
  neutral: 'bg-surface-mid text-body',
  danger: 'bg-danger-soft text-danger-ink',
};

type Props = Pick<KosDetail, 'chips' | 'roomName' | 'name' | 'address' | 'rating' | 'reviews' | 'verifiedLabel'> & {
  mapUrl: string;
};

/** Kartu judul: chip tipe, nama kamar, alamat, rating & lencana verifikasi. */
export function KosSummaryCard({ chips, roomName, name, address, rating, reviews, verifiedLabel, mapUrl }: Props) {
  return (
    <section aria-labelledby="kos-title" className={cn(cardClass, 'flex flex-col gap-4')}>
      <ul className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.label} className={cn('flex items-center gap-1 rounded-full px-2.5 py-1 text-2xs', chip.tone === 'neutral' ? 'font-medium' : 'font-semibold', CHIP_TONE[chip.tone])}>
            <Icon icon={chip.icon} className="size-3.5" aria-hidden="true" />
            {chip.label}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3">
        <h1 id="kos-title" className="text-[26px] leading-8 font-extrabold tracking-[-0.03em] text-ink sm:text-[32px] sm:leading-[42px]">
          {roomName} – {name}
        </h1>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-brand-green">
          <span className="flex items-start gap-1">
            <Icon icon="material-symbols:location-on-outline" className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {address}
          </span>
          <span aria-hidden="true" className="size-1 rounded-full bg-body" />
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-0.5 text-2xs font-medium text-brand hover:underline">
            Lihat di Peta
            <Icon icon="material-symbols:open-in-new" className="size-3" aria-hidden="true" />
          </a>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4">
        <p className="flex items-center gap-1.5">
          <Icon icon="material-symbols:star-rounded" className="size-5 text-amber-400" aria-hidden="true" />
          <span className="text-lg font-bold text-ink">{rating}</span>
          <span className="text-sm text-body">({reviews} Ulasan Penghuni Terverifikasi)</span>
        </p>
        <span aria-hidden="true" className="hidden h-4 w-px bg-slate-200 sm:block" />
        <span className="flex items-center gap-1 rounded-full bg-mint-bright/40 px-2.5 py-1 text-2xs font-semibold text-brand-green">
          <Icon icon="material-symbols:verified-outline" className="size-3.5" aria-hidden="true" />
          {verifiedLabel}
        </span>
      </div>
    </section>
  );
}
