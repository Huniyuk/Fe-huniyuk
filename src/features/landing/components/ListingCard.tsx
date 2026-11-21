import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { kosDetailPath } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { KosListing } from '@/features/landing/types/landing.type';

const chipShadow = 'shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]';

export function ListingCard({ listing }: { listing: KosListing }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className={cn('flex flex-col overflow-hidden rounded-3xl bg-white', chipShadow)}>
      <div className="relative h-[227px]">
        <img src={listing.photo} alt={listing.name} className="size-full object-cover" loading="lazy" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className={cn('rounded-full bg-brand-green px-3 py-1 text-2xs font-semibold tracking-label text-white', chipShadow)}>
            {listing.category}
          </span>
          <span className={cn('flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-2xs font-semibold tracking-label text-white', chipShadow)}>
            <Icon icon="material-symbols:verified" className="size-3.5" aria-hidden="true" />
            Terverifikasi
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          aria-pressed={saved}
          aria-label={saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          className={cn('absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-surface/90 text-danger', chipShadow)}
        >
          <Icon icon={saved ? 'material-symbols:favorite' : 'material-symbols:favorite-outline'} className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 pb-0">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1">
              <Icon icon="material-symbols:star-rounded" className="size-4 text-amber-400" aria-hidden="true" />
              <span className="text-xs leading-4 font-bold tracking-[0.02em] text-ink">{listing.rating}</span>
              <span className="text-2xs font-medium tracking-label text-muted">({listing.reviews} ulasan)</span>
            </p>
            <span className="rounded-md bg-mint-bright/40 px-2 py-0.5 text-2xs font-bold tracking-label text-brand-green">
              {listing.highlight}
            </span>
          </div>
          <h3 className="truncate text-lg leading-[26px] font-bold text-ink" title={listing.name}>
            {listing.name}
          </h3>
          <p className="flex items-center gap-1.5 text-sm text-body">
            <Icon icon="material-symbols:location-on-outline" className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{listing.location}</span>
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {listing.facilities.map((f) => (
            <li key={f.label} className="flex items-center gap-1 rounded-lg bg-surface-mid px-2.5 py-1 text-2xs font-medium tracking-label text-body">
              <Icon icon={f.icon} className="size-3.5" aria-hidden="true" />
              {f.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 bg-surface-low px-6 pt-4 pb-6">
        <div>
          <p className="text-2xs font-medium tracking-label text-body">Harga Sewa</p>
          <p className="flex items-baseline gap-1 whitespace-nowrap">
            <span className="text-xl font-extrabold text-brand">{formatRupiah(listing.price)}</span>
            <span className="text-2xs font-medium tracking-label text-body">/ bln</span>
          </p>
        </div>
        <Link to={kosDetailPath(listing.id)} className="shrink-0 rounded-xl bg-brand px-4 py-2.5 text-xs leading-4 font-bold tracking-[0.02em] text-white transition hover:brightness-110">
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}
